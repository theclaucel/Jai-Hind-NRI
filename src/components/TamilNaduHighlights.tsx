import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { WORK_KINDS, WORK_SITES } from "../data";
import Icon from "./Icon";
import Photo from "./Photo";
import { MAP_HEIGHT, MAP_WIDTH, PUDUCHERRY_SHAPES, SITE_PINS, TN_OUTLINE } from "../tamilNaduMap";
import type { District } from "../tamilNaduDistricts";
import type { WorkKind, WorkSite } from "../types";

interface Point {
  x: number;
  y: number;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Where things sit on screen, in pixels from the top-left corner of the frame
interface Layout {
  width: number;
  height: number;
  map: Box;
  slots: Record<string, Box>;
}

interface Stop {
  place: WorkSite;
  pin: Point;
  side: "left" | "right";
}

// The route between the places of a category: a gentle arc from each place to the next, bowing towards the middle of the state
interface Leg {
  from: Point;
  control: Point;
  to: Point;
}

const MAP_CENTER = { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 };

// Each place goes on the side of the map it lies on, so the line to its card is short. If they all lie on one side, the one
// nearest the middle moves to the other, so both sides have a card.
function buildStops(places: WorkSite[]): Stop[] {
  const stops: Stop[] = places.map((place) => {
    const pin = SITE_PINS[place.id];
    return { place, pin, side: pin.x < MAP_CENTER.x ? "left" : "right" };
  });
  const onLeft = stops.filter((stop) => stop.side === "left").length;
  if (stops.length > 1 && (onLeft === 0 || onLeft === stops.length)) {
    const nearest = stops.reduce((best, stop) => (Math.abs(stop.pin.x - MAP_CENTER.x) < Math.abs(best.pin.x - MAP_CENTER.x) ? stop : best));
    nearest.side = nearest.side === "left" ? "right" : "left";
  }
  return stops;
}

function buildLegs(stops: Stop[]): Leg[] {
  return stops.slice(0, -1).map((stop, index) => {
    const from = stop.pin;
    const to = stops[index + 1].pin;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const bow = length * 0.22;
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const a = { x: mid.x - (dy / length) * bow, y: mid.y + (dx / length) * bow };
    const b = { x: mid.x + (dy / length) * bow, y: mid.y - (dx / length) * bow };
    const nearer = Math.hypot(a.x - MAP_CENTER.x, a.y - MAP_CENTER.y) < Math.hypot(b.x - MAP_CENTER.x, b.y - MAP_CENTER.y);
    return { from, control: nearer ? a : b, to };
  });
}

interface CategoryData {
  category: WorkKind;
  stops: Stop[];
  legs: Leg[];
}

const CATEGORIES: CategoryData[] = WORK_KINDS.map((category) => {
  const stops = buildStops(WORK_SITES.filter((site) => site.kind === category.id && SITE_PINS[site.id]));
  return { category, stops, legs: buildLegs(stops) };
}).filter((entry) => entry.stops.length > 0);

const legPath = (leg: Leg) => `M${leg.from.x} ${leg.from.y}Q${leg.control.x} ${leg.control.y} ${leg.to.x} ${leg.to.y}`;

// Where the traveller is when it has made `journey` places' worth of the trip (0 = first place)
const routePoint = (stops: Stop[], legs: Leg[], journey: number): Point => {
  if (legs.length === 0) return stops[0].pin;
  const index = Math.min(legs.length - 1, Math.max(0, Math.floor(journey)));
  const t = clamp01(journey - index);
  const u = 1 - t;
  const { from, control, to } = legs[index];
  return { x: u * u * from.x + 2 * u * t * control.x + t * t * to.x, y: u * u * from.y + 2 * u * t * control.y + t * t * to.y };
};

// How long each place stays on show before the next one, and how long the traveller takes to get there
const ADVANCE_MS = 6500;

// Timing of the build-up after a category is chosen (0 to 1): when each place's pin drops, its line draws and its card flies out
const pinWindow = (index: number) => [0.02 + index * 0.12, 0.32 + index * 0.12];
const lineWindow = (index: number) => [0.12 + index * 0.12, 0.55 + index * 0.12];
const cardWindow = (index: number) => [0.05 + index * 0.12, 0.5 + index * 0.12];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - Math.pow(1 - clamp01(value), 3);

// Straight-line map from input steps to output values, held at the first and last output outside the steps
const mapRange = (value: number, input: number[], output: number[]) => {
  if (value <= input[0]) return output[0];
  for (let i = 1; i < input.length; i++) {
    if (value <= input[i]) {
      const span = input[i] - input[i - 1];
      const share = span === 0 ? 1 : (value - input[i - 1]) / span;
      return output[i - 1] + (output[i] - output[i - 1]) * share;
    }
  }
  return output[output.length - 1];
};

const useMapped = (source: MotionValue<number>, input: number[], output: number[]) =>
  useTransform(source, (value) => mapRange(value, input, output));

// The map is drawn to fit the empty middle of the frame; these turn map units into screen pixels
function mapTransform(layout: Layout) {
  const s = Math.min(layout.map.w / MAP_WIDTH, layout.map.h / MAP_HEIGHT) * 1.08;
  return {
    s,
    ox: layout.map.x + (layout.map.w - MAP_WIDTH * s) / 2,
    oy: layout.map.y + (layout.map.h - MAP_HEIGHT * s) / 2,
  };
}

const toScreen = (pin: Point, transform: ReturnType<typeof mapTransform>): Point => ({
  x: transform.ox + pin.x * transform.s,
  y: transform.oy + pin.y * transform.s,
});

// Measures the frame, the empty cell for the map and the slot of every card, and measures again when the frame is resized
// or another category brings other cards
function useFrameLayout(
  frameRef: { current: HTMLDivElement | null },
  mapRef: { current: HTMLDivElement | null },
  slotRefs: { current: Record<string, HTMLDivElement | null> },
  placeIds: string[],
  categoryId: string,
) {
  const [layout, setLayout] = useState<Layout | null>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const map = mapRef.current;
    if (!frame || !map) return;

    const measure = () => {
      const origin = frame.getBoundingClientRect();
      const boxOf = (element: Element): Box => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - origin.left, y: rect.top - origin.top, w: rect.width, h: rect.height };
      };
      const slots: Record<string, Box> = {};
      for (const id of placeIds) {
        const element = slotRefs.current[id];
        if (element) slots[id] = boxOf(element);
      }
      setLayout({ width: origin.width, height: origin.height, map: boxOf(map), slots });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(map);
    return () => observer.disconnect();
  }, [categoryId]);

  return layout;
}

// A pin that drops onto the map. The place on show gets a ripple, and places already passed are filled in.
function PinMarker({ stop, index, intro, active, s }: { stop: Stop; index: number; intro: MotionValue<number>; active: number; s: number }) {
  const drop = useMapped(intro, pinWindow(index), [0, 1]);
  const isActive = active === index;
  const visited = active >= index;
  const u = (pixels: number) => pixels / s;

  return (
    <g transform={`translate(${stop.pin.x} ${stop.pin.y})`}>
      <m.g style={{ opacity: drop, scale: drop, transformBox: "fill-box", transformOrigin: "center" }}>
        {isActive && (
          <circle key={`ping-${stop.place.id}`} r={u(9)} fill="none" stroke="#f4ebd9" strokeWidth={u(1.6)} className="animate-pin-ping" />
        )}
        <g
          className="transition-transform duration-500"
          style={{ transform: isActive ? "scale(1.4)" : "scale(1)", transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle
            r={u(6)}
            stroke="#f4ebd9"
            strokeWidth={u(1.6)}
            className={`transition-colors duration-500 ${visited ? "fill-gold-400" : "fill-navy-900"}`}
          />
          <circle r={u(2.2)} className={`transition-colors duration-500 ${visited ? "fill-navy-950" : "fill-gold-300"}`} />
        </g>
      </m.g>
    </g>
  );
}

// The gold trail that fills in behind the traveller on one leg of the route
function LegTrail({ leg, index, journey, s }: { leg: Leg; index: number; journey: MotionValue<number>; s: number }) {
  const drawn = useTransform(journey, (value) => clamp01(value - index));
  const opacity = useTransform(journey, (value) => (value - index > 0.002 ? 1 : 0));

  return (
    <m.path
      d={legPath(leg)}
      fill="none"
      stroke="#e0b873"
      strokeWidth={2.4 / s}
      strokeLinecap="round"
      style={{ pathLength: drawn, opacity }}
    />
  );
}

// The light that travels the route: a bright dot with a soft glow that lights up the map around it
function Traveller({ stops, legs, journey, intro, s }: { stops: Stop[]; legs: Leg[]; journey: MotionValue<number>; intro: MotionValue<number>; s: number }) {
  const x = useTransform(journey, (value) => routePoint(stops, legs, value).x);
  const y = useTransform(journey, (value) => routePoint(stops, legs, value).y);
  const opacity = useMapped(intro, [0.4, 0.8], [0, 1]);

  return (
    <m.g style={{ x, y, opacity }}>
      <circle r={150 / s} fill="url(#tn-lantern)" />
      <circle r={11 / s} fill="#e7d3b2" fillOpacity={0.35} />
      <circle r={5 / s} fill="#fff7e6" stroke="#c5985b" strokeWidth={1.6 / s} />
    </m.g>
  );
}

// A line from a place's card to its pin. It draws as the card flies out; the line to the place on show glows and has light running along it.
function Connector({ stop, index, intro, layout, active }: { stop: Stop; index: number; intro: MotionValue<number>; layout: Layout; active: number }) {
  const draw = useMapped(intro, lineWindow(index), [0, 1]);
  const slot = layout.slots[stop.place.id];
  if (!slot) return null;

  const pin = toScreen(stop.pin, mapTransform(layout));
  // A card under the map (on a phone) is joined from its top edge; a card beside the map from the edge that faces it
  const below = slot.y >= layout.map.y + layout.map.h - 2;
  const ax = below ? slot.x + slot.w / 2 : stop.side === "left" ? slot.x + slot.w : slot.x;
  const ay = below ? slot.y : slot.y + slot.h / 2;
  const mx = (ax + pin.x) / 2;
  const my = (ay + pin.y) / 2;
  const d = below ? `M${ax} ${ay}C${ax} ${my} ${pin.x} ${my} ${pin.x} ${pin.y}` : `M${ax} ${ay}C${mx} ${ay} ${mx} ${pin.y} ${pin.x} ${pin.y}`;
  const isActive = active === index;

  return (
    <g>
      <m.path
        d={d}
        fill="none"
        stroke="#d7b786"
        strokeWidth={1.25}
        strokeLinecap="round"
        style={{ pathLength: draw }}
        className={`transition-opacity duration-500 ${isActive ? "opacity-90" : "opacity-30"}`}
      />
      {isActive && (
        <path
          key={`flow-${stop.place.id}`}
          d={d}
          fill="none"
          stroke="#fff7e6"
          strokeWidth={2.5}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0.12 0.88"
          className="animate-connector-flow"
        />
      )}
    </g>
  );
}

// The tint of each district, a faint white over the state's fill, so that districts that touch can be told apart
const DISTRICT_TINT = [0.02, 0.07, 0.12, 0.17];

// The district outlines are the biggest piece of data on the page, so they are a separate chunk of code, fetched when the map
// is about to come into view. Until they arrive the map simply has no districts.
function useDistricts(wanted: boolean) {
  const [districts, setDistricts] = useState<District[] | null>(null);

  useEffect(() => {
    if (!wanted) return;
    let cancelled = false;
    import("../tamilNaduDistricts")
      .then((module) => {
        if (!cancelled) setDistricts(module.DISTRICTS);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [wanted]);

  return districts;
}

// One district tile. The pointer over it shows its name, and a tile that holds one of the places on show can be clicked to pick that place.
function DistrictTile({
  district,
  delay,
  draw,
  s,
  selectable,
  onHover,
  onPick,
}: {
  district: District;
  delay: number;
  draw: MotionValue<number>;
  s: number;
  selectable: boolean;
  onHover: (id: string | null) => void;
  onPick: () => void;
}) {
  const reveal = useMapped(draw, [0.2 + delay, 0.5 + delay], [0, 1]);

  return (
    <m.path
      d={district.d}
      fillRule="evenodd"
      fill="#ffffff"
      fillOpacity={DISTRICT_TINT[district.shade] ?? 0.05}
      stroke="#e7d3b2"
      strokeOpacity={0.22}
      strokeWidth={1.1 / s}
      strokeLinejoin="round"
      style={{ opacity: reveal, pointerEvents: "all" }}
      className={selectable ? "cursor-pointer" : undefined}
      onPointerEnter={(event: React.PointerEvent) => {
        if (event.pointerType === "mouse") onHover(district.id);
      }}
      onPointerLeave={(event: React.PointerEvent) => {
        if (event.pointerType === "mouse") onHover(null);
      }}
      onClick={() => {
        onHover(district.id);
        onPick();
      }}
    />
  );
}

// The district of a place on show: gold, building up with the intro; the one on show also breathes
function LitDistrict({ district, index, intro, active, s }: { district: District; index: number; intro: MotionValue<number>; active: boolean; s: number }) {
  const lit = useMapped(intro, pinWindow(index), [0, 1]);

  return (
    <m.g style={{ opacity: lit }} className="pointer-events-none">
      <path
        d={district.d}
        fillRule="evenodd"
        fill="#e0b873"
        fillOpacity={0.2}
        stroke="#f1cf8f"
        strokeOpacity={0.55}
        strokeWidth={1.3 / s}
        strokeLinejoin="round"
      />
      <path
        d={district.d}
        fillRule="evenodd"
        fill="#f6dba3"
        stroke="#fff4d9"
        strokeWidth={1.8 / s}
        strokeLinejoin="round"
        className={`transition-opacity duration-500 ${active ? "animate-district-glow" : "opacity-0"}`}
      />
    </m.g>
  );
}

// The names of the cities on show, beside their pins on the side facing the middle of the map (away from the line to the card),
// and the name of the district the pointer is on
function MapLabels({ stops, active, hovered, s }: { stops: Stop[]; active: number; hovered: District | undefined; s: number }) {
  const u = (pixels: number) => pixels / s;
  const halo = { paintOrder: "stroke", stroke: "#0a1224", strokeWidth: u(3.2), strokeLinejoin: "round" } as const;
  const hoveredIsStop = hovered ? stops.some((stop) => stop.place.district === hovered.id) : false;

  return (
    <g className="pointer-events-none" fill="#fff7e6" fontWeight={600}>
      {stops.map((stop, index) => {
        const toRight = stop.side === "left";
        return (
          <text
            key={stop.place.id}
            x={stop.pin.x + (toRight ? u(11) : -u(11))}
            y={stop.pin.y + u(4)}
            textAnchor={toRight ? "start" : "end"}
            fillOpacity={active === index ? 1 : 0.6}
            style={{ fontSize: u(11.5), transition: "fill-opacity 500ms", ...halo }}
          >
            {stop.place.location}
          </text>
        );
      })}
      {hovered && !hoveredIsStop && (
        <text x={hovered.label.x} y={hovered.label.y + u(4)} textAnchor="middle" fill="#ffffff" style={{ fontSize: u(11), ...halo }}>
          {hovered.name}
        </text>
      )}
    </g>
  );
}

interface OverlayProps {
  layout: Layout;
  stops: Stop[];
  legs: Leg[];
  others: Point[];
  intro: MotionValue<number>;
  draw: MotionValue<number>;
  journey: MotionValue<number>;
  active: number;
  districts: District[] | null;
  hovered: string | null;
  onHover: (id: string | null) => void;
  onSelect: (index: number) => void;
}

// Everything drawn over the frame's background and under the cards: the map, the route, the pins, the traveller and the lines to the cards
function MapOverlay({ layout, stops, legs, others, intro, draw, journey, active, districts, hovered, onHover, onSelect }: OverlayProps) {
  const { s, ox, oy } = mapTransform(layout);
  const u = (pixels: number) => pixels / s;
  const narrow = layout.width < 700;

  // The districts by id, and how long each waits before it lights up: from north to south, the first time the state draws itself
  const { byId, delayOf } = useMemo(() => {
    const list = districts ?? [];
    const north = Math.min(...list.map((district) => district.label.y));
    const span = Math.max(...list.map((district) => district.label.y)) - north || 1;
    return {
      byId: Object.fromEntries(list.map((district) => [district.id, district])) as Record<string, District>,
      delayOf: (district: District) => ((district.label.y - north) / span) * 0.3,
    };
  }, [districts]);
  const hoveredDistrict = hovered ? byId[hovered] : undefined;

  const outlineOn = useTransform(draw, (value) => (value > 0.002 ? 1 : 0));
  const fill = useMapped(draw, [0.25, 0.7], [0, 1]);
  const glow = useMapped(draw, [0.25, 0.7], [0, 0.4]);
  const guides = useMapped(draw, [0.3, 0.8], [0, 1]);
  const plan = useMapped(intro, [0.3, 0.8], [0, 1]);

  return (
    <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
      <defs>
        <linearGradient id="tn-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26395f" />
          <stop offset="1" stopColor="#101a30" />
        </linearGradient>
        <radialGradient id="tn-lantern">
          <stop offset="0" stopColor="#e7d3b2" stopOpacity="0.3" />
          <stop offset="1" stopColor="#e7d3b2" stopOpacity="0" />
        </radialGradient>
        <filter id="tn-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="tn-clip">
          <path d={TN_OUTLINE} />
        </clipPath>
      </defs>

      <g transform={`translate(${ox} ${oy}) scale(${s})`}>
        {/* The map: a soft glow, the filled shape, faint latitude and longitude lines, and the outline drawing itself */}
        <m.path d={TN_OUTLINE} fill="none" stroke="#c5985b" strokeWidth={u(10)} filter="url(#tn-glow)" style={{ opacity: glow }} />
        <m.path d={TN_OUTLINE} fill="url(#tn-fill)" style={{ opacity: fill }} />
        <m.path d={PUDUCHERRY_SHAPES} fill="url(#tn-fill)" style={{ opacity: fill }} />
        {/* The districts, clipped to the outline: tinted tiles with thin borders, and the ones that hold the places on show in gold */}
        <g clipPath="url(#tn-clip)">
          {(districts ?? []).map((district) => (
            <React.Fragment key={district.id}>
              <DistrictTile
                district={district}
                delay={delayOf(district)}
                draw={draw}
                s={s}
                selectable={stops.some((stop) => stop.place.district === district.id)}
                onHover={onHover}
                onPick={() => {
                  const index = stops.findIndex((stop) => stop.place.district === district.id);
                  if (index >= 0) onSelect(index);
                }}
              />
            </React.Fragment>
          ))}
          {stops.map((stop, index) => {
            const district = byId[stop.place.district];
            return district ? (
              <React.Fragment key={`lit-${stop.place.id}`}>
                <LitDistrict district={district} index={index} intro={intro} active={active === index} s={s} />
              </React.Fragment>
            ) : null;
          })}
          {hoveredDistrict && <path d={hoveredDistrict.d} fillRule="evenodd" fill="#ffffff" fillOpacity={0.14} className="pointer-events-none" />}
        </g>
        <m.path
          d={TN_OUTLINE}
          fill="none"
          stroke="#e0b873"
          strokeWidth={u(2)}
          strokeLinejoin="round"
          style={{ pathLength: draw, opacity: outlineOn }}
        />

        {/* Names of the water around it, and the name of the state in Tamil */}
        <m.g style={{ opacity: guides }} fill="#e7d3b2" fillOpacity={0.45}>
          <text
            transform="translate(507 267) rotate(90)"
            textAnchor="middle"
            className="font-accent"
            style={{ fontSize: u(11), letterSpacing: `${u(2)}px` }}
          >
            Bay of Bengal
          </text>
          <text
            transform="translate(-47 337) rotate(-90)"
            textAnchor="middle"
            className="font-accent"
            style={{ fontSize: u(11), letterSpacing: `${u(2)}px` }}
          >
            Arabian Sea
          </text>
          {!narrow && (
            <text x="203" y="646" textAnchor="middle" className="font-accent" style={{ fontSize: u(11), letterSpacing: `${u(2)}px` }}>
              Indian Ocean
            </text>
          )}
          <text x={narrow ? 74 : 8} y="46" fillOpacity={0.7} style={{ fontSize: u(narrow ? 20 : 26), fontWeight: 600 }}>
            தமிழ்நாடு
          </text>
          {districts && (
            <text x={narrow ? 74 : 8} y={narrow ? 80 : 68} fillOpacity={0.55} style={{ fontSize: u(11), letterSpacing: `${u(1.5)}px` }}>
              {districts.length} districts
            </text>
          )}
        </m.g>

        {/* The places in the other categories, as small dots, so the map is never empty */}
        {others.map((pin, index) => (
          <circle key={index} cx={pin.x} cy={pin.y} r={u(3.2)} fill="#e7d3b2" fillOpacity={0.35} />
        ))}

        {/* The planned route, dashed, with the gold trail filling in behind the traveller */}
        <m.g style={{ opacity: plan }}>
          {legs.map((leg, index) => (
            <path
              key={index}
              d={legPath(leg)}
              fill="none"
              stroke="#e7d3b2"
              strokeOpacity={0.35}
              strokeWidth={u(1.4)}
              strokeDasharray={`${u(3)} ${u(6)}`}
              strokeLinecap="round"
            />
          ))}
        </m.g>
        {legs.map((leg, index) => (
          <React.Fragment key={`${stops[index].place.id}-trail`}>
            <LegTrail leg={leg} index={index} journey={journey} s={s} />
          </React.Fragment>
        ))}
      </g>

      {/* Lines from the cards to the pins, in screen pixels */}
      {stops.map((stop, index) => (
        <React.Fragment key={stop.place.id}>
          <Connector stop={stop} index={index} intro={intro} layout={layout} active={active} />
        </React.Fragment>
      ))}

      {/* Pins and the traveller sit above the lines */}
      <g transform={`translate(${ox} ${oy}) scale(${s})`}>
        {stops.map((stop, index) => (
          <React.Fragment key={stop.place.id}>
            <PinMarker stop={stop} index={index} intro={intro} active={active} s={s} />
          </React.Fragment>
        ))}
        <Traveller stops={stops} legs={legs} journey={journey} intro={intro} s={s} />
        <MapLabels stops={stops} active={active} hovered={hoveredDistrict} s={s} />
      </g>
    </svg>
  );
}

// One photo card. It flies out of its pin when a category is chosen; the one on show is bright and the rest a little dimmer.
// On a tablet or a computer the cards stand in two columns beside the map; on a phone they stand in a row under it, in the
// order `rank` gives. Their photos show at every size.
function StopCard({
  stop,
  index,
  rank,
  active,
  intro,
  layoutRef,
  slotRefs,
  onSelect,
}: {
  stop: Stop;
  index: number;
  rank: number;
  active: number;
  intro: MotionValue<number>;
  layoutRef: { current: Layout | null };
  slotRefs: { current: Record<string, HTMLDivElement | null> };
  onSelect: (index: number) => void;
}) {
  const { place } = stop;
  const arrive = useMapped(intro, cardWindow(index), [0, 1]);

  // How far the card is from its pin, in pixels, read as the build-up plays
  const offset = (axis: "x" | "y") => (value: number) => {
    const layout = layoutRef.current;
    const slot = layout?.slots[place.id];
    if (!layout || !slot) return 0;
    const pin = toScreen(stop.pin, mapTransform(layout));
    const distance = axis === "x" ? pin.x - (slot.x + slot.w / 2) : pin.y - (slot.y + slot.h / 2);
    return distance * (1 - easeOut(value));
  };
  const x = useTransform(arrive, offset("x"));
  const y = useTransform(arrive, offset("y"));
  const scale = useTransform(arrive, (value) => 0.2 + 0.8 * easeOut(value));
  const opacity = useTransform(arrive, (value) => clamp01(value * 3));

  const isActive = active === index;

  return (
    <div
      ref={(element) => {
        slotRefs.current[place.id] = element;
      }}
      style={{ "--rank": rank } as React.CSSProperties}
      className="h-28 w-full max-md:order-(--rank) md:h-36 lg:h-44 xl:h-48"
    >
      <m.div style={{ x, y, scale, opacity }} className="h-full w-full">
        <button
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`Show ${place.title}`}
          aria-current={isActive}
          className={`group pointer-events-auto relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl ring-1 transition duration-500 ${
            isActive
              ? "opacity-100 ring-2 ring-gold-400 shadow-[0_0_36px_-6px] shadow-gold-400/60 lg:scale-[1.04]"
              : "opacity-75 ring-white/20 hover:opacity-100"
          }`}
        >
          <Photo
            src={place.image}
            widths={[640]}
            sizes="(min-width: 1280px) 304px, (min-width: 1024px) 224px, (min-width: 768px) 160px, 33vw"
            alt={place.imageAlt}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent"></span>
          <span className="absolute inset-x-0 bottom-0 p-2 text-left md:p-3.5">
            <span className="block truncate text-[11px] font-medium text-gold-200 md:text-xs">{place.location}</span>
            <span className="mt-0.5 hidden text-sm font-semibold leading-snug text-white md:line-clamp-2">{place.title}</span>
          </span>
        </button>
      </m.div>
    </div>
  );
}

// The words for every place, in a panel along the bottom of the frame. They are stacked and the one on show fades in.
function PlacePanels({ activeId }: { activeId: string }) {
  return (
    <div className="relative z-20 mx-4 mb-4 h-56 md:mx-6 md:h-44 lg:h-32">
      {WORK_SITES.map((place) => {
        const on = place.id === activeId;
        const category = WORK_KINDS.find((item) => item.id === place.kind);
        return (
          <div
            key={place.id}
            id={`place-${place.id}`}
            aria-hidden={!on}
            className={`absolute inset-0 grid content-start gap-2 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 backdrop-blur-md transition duration-500 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:content-center md:items-center md:gap-8 md:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-10 lg:px-7 ${
              on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <div className="text-left">
              <div className="flex items-center gap-3 text-xs md:block">
                <span className="font-medium text-white/50 md:block">{category?.title}</span>
                <span className="eyebrow eyebrow-dark md:mt-1">{place.location}</span>
              </div>
              <h3 className="font-heading mt-1 text-xl font-bold leading-tight tracking-tight text-white lg:text-2xl">{place.title}</h3>
            </div>
            <p className="line-clamp-6 pr-9 text-left text-[13px] leading-snug text-white/75 md:line-clamp-5 md:pr-0 md:text-[15px] md:leading-relaxed lg:line-clamp-4 lg:text-base">
              {place.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// The photo of the place on show, blurred and dim behind everything, so the frame takes on its colours
function Ambient({ activeId }: { activeId: string }) {
  return (
    <>
      {WORK_SITES.map((place) => (
        <React.Fragment key={place.id}>
          <Photo
            src={place.image}
            widths={[640]}
            alt=""
            className={`absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-1000 ${place.id === activeId ? "opacity-30" : "opacity-0"}`}
          />
        </React.Fragment>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgba(197,168,128,0.12),transparent_70%)]"></div>
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:26px_26px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-transparent to-navy-950/70"></div>
    </>
  );
}

// The tabs, then the frame with the map in the middle and the places of the chosen category around it. Choosing a category
// redraws the pins, the route and the cards; the places are shown one after another, and a card can be chosen too.
function CategoryExplorer() {
  const reduceMotion = useReducedMotion();
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].category.id);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const current = CATEGORIES.find((entry) => entry.category.id === categoryId) ?? CATEGORIES[0];
  const { stops, legs } = current;
  const activeStop = stops[Math.min(active, stops.length - 1)];
  const others = WORK_SITES.filter((site) => site.kind !== current.category.id && SITE_PINS[site.id]).map((site) => SITE_PINS[site.id]);

  const layout = useFrameLayout(frameRef, mapRef, slotRefs, stops.map((stop) => stop.place.id), categoryId);
  const layoutRef = useRef<Layout | null>(null);
  layoutRef.current = layout;

  // intro: the pins, lines and cards building up; draw: the outline of the state; journey: where the traveller is on the route
  const intro = useMotionValue(1);
  const draw = useMotionValue(1);
  const journey = useMotionValue(0);
  const inView = useInView(frameRef, { once: true, amount: 0.3 });
  const districts = useDistricts(useInView(frameRef, { once: true, margin: "500px 0px 500px 0px" }));

  // The first time the frame scrolls into view, the outline draws itself and the first category builds up
  useEffect(() => {
    if (!inView || reduceMotion) return;
    draw.set(0);
    animate(draw, 1, { duration: 2.2, ease: "easeInOut" });
    intro.set(0);
    animate(intro, 1, { duration: 1.6, ease: "easeOut" });
  }, [inView]);

  // The traveller moves to the place on show
  useEffect(() => {
    animate(journey, active, { duration: reduceMotion ? 0 : 1.1, ease: [0.4, 0, 0.2, 1] });
  }, [active]);

  // Move on to the next place on a timer, unless the visitor is pointing at the frame or the tab is in the background
  useEffect(() => {
    if (paused || reduceMotion || !inView) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((now) => (now + 1) % stops.length);
    }, ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, inView, stops.length, active, categoryId]);

  const selectCategory = (id: string) => {
    if (id === categoryId) return;
    setCategoryId(id);
    setActive(0);
    setHovered(null);
    journey.set(0);
    intro.set(reduceMotion ? 1 : 0);
    if (!reduceMotion) animate(intro, 1, { duration: 1.4, ease: "easeOut" });
  };

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = CATEGORIES[(index + step + CATEGORIES.length) % CATEGORIES.length].category.id;
    selectCategory(next);
    document.getElementById(`category-tab-${next}`)?.focus();
  };

  // On a phone the cards stand in a row, in the order of their pins from west to east, so that the lines to the pins cross as little as possible
  const westToEast = [...stops].sort((a, b) => a.pin.x - b.pin.x);

  const renderCards = (side: "left" | "right") =>
    stops
      .map((stop, index) => ({ stop, index }))
      .filter((entry) => entry.stop.side === side)
      .sort((a, b) => a.stop.pin.y - b.stop.pin.y)
      .map(({ stop, index }) => (
        <React.Fragment key={stop.place.id}>
          <StopCard
            stop={stop}
            index={index}
            rank={westToEast.indexOf(stop)}
            active={active}
            intro={intro}
            layoutRef={layoutRef}
            slotRefs={slotRefs}
            onSelect={setActive}
          />
        </React.Fragment>
      ));

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12">
      <div role="tablist" aria-label="Kinds of work" className={`flex flex-wrap justify-center gap-3 ${CATEGORIES.length > 1 ? "" : "hidden"}`}>
        {CATEGORIES.map(({ category }, index) => {
          const selected = category.id === categoryId;
          return (
            <button
              key={category.id}
              id={`category-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="tamil-nadu-frame"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectCategory(category.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold ring-1 transition duration-300 ${
                selected
                  ? "bg-navy-950 text-white shadow-lg shadow-navy-950/20 ring-navy-950"
                  : "bg-white text-navy-900 ring-slate-200 hover:-translate-y-0.5 hover:ring-gold-500"
              }`}
            >
              <span className={selected ? "text-gold-300" : "text-gold-700"}>
                <Icon name={category.iconName} size={18} />
              </span>
              {category.title}
            </button>
          );
        })}
      </div>
      {current.category.blurb && <p className="mx-auto mt-5 max-w-2xl text-center text-base text-slate-600">{current.category.blurb}</p>}

      <div
        ref={frameRef}
        id="tamil-nadu-frame"
        role="tabpanel"
        aria-labelledby={`category-tab-${categoryId}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative mt-8 flex h-[54rem] flex-col overflow-hidden rounded-3xl bg-navy-950 shadow-2xl shadow-navy-950/20 md:h-[44rem]"
      >
        <Ambient activeId={activeStop.place.id} />

        {layout && (
          <MapOverlay
            layout={layout}
            stops={stops}
            legs={legs}
            others={others}
            intro={intro}
            draw={draw}
            journey={journey}
            active={active}
            districts={districts}
            hovered={hovered}
            onHover={setHovered}
            onSelect={setActive}
          />
        )}

        {/* From a tablet up: three columns, with the cards on the left, the empty cell the map is drawn into, and the cards on the right.
            On a phone the map takes the full width and the cards stand in a row under it (the two columns then dissolve, so the cards
            become cells of the grid). The grid lets the pointer through to the districts under it; only the cards themselves take it. */}
        <div className="pointer-events-none relative z-20 grid min-h-0 flex-1 grid-cols-3 grid-rows-[minmax(0,1fr)_auto] gap-x-3 gap-y-3 px-4 pt-5 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_minmax(0,10rem)] md:grid-rows-[minmax(0,1fr)] md:gap-y-0 md:px-6 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,14rem)] lg:gap-x-8 xl:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_minmax(0,19rem)]">
          <div ref={mapRef} className="col-span-3 row-start-1 min-h-0 md:col-span-1 md:col-start-2"></div>
          <div className="contents md:col-start-1 md:row-start-1 md:flex md:min-h-0 md:flex-col md:justify-center md:gap-4 md:py-2 lg:gap-5">{renderCards("left")}</div>
          <div className="contents md:col-start-3 md:row-start-1 md:flex md:min-h-0 md:flex-col md:justify-center md:gap-4 md:py-2 lg:gap-5">{renderCards("right")}</div>
        </div>

        <PlacePanels activeId={activeStop.place.id} />
      </div>
    </div>
  );
}

// The same places as plain cards, one group for each category, for visitors who ask their device to reduce motion
function StaticPlaces() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-6 md:space-y-24 md:px-12">
      {CATEGORIES.map(({ category, stops }) => (
        <div key={category.id} id={`category-${category.id}`}>
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-navy-950 md:text-3xl">{category.title}</h3>
            <p className="mt-3 text-base text-slate-600">{category.blurb}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {stops.map(({ place }) => (
              <article key={place.id} id={`place-${place.id}`} className="text-left">
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-navy-950/10">
                  <Photo
                    src={place.image}
                    widths={[640, 1280]}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                    alt={place.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="eyebrow mt-6">{place.location}</span>
                <h4 className="font-heading mt-3 text-2xl font-bold tracking-tight text-navy-950">{place.title}</h4>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{place.description}</p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TamilNaduHighlights() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="tamil-nadu" className="bg-white">
      {/* Section Heading Module */}
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-24 md:px-12 md:pb-14 md:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Where we work</span>
          <h2 className="section-title mt-4">
            Our work, <span className="font-accent text-gold-700">across Tamil Nadu</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            Whether a house is being built, renovated or simply looked after, our teams work on the ground in cities and towns across Tamil Nadu.          </p>
        </div>
      </div>

      {reduceMotion ? <StaticPlaces /> : <CategoryExplorer />}

      <div className="h-24 md:h-32"></div>
    </section>
  );
}
