import React, { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";
import { HERO_SLIDES } from "../data";
import Photo from "./Photo";

// Each place stays on screen this long, then the next one fades in over FADE_MS
const SLIDE_MS = 6500;
const FADE_MS = 1800;

// Per photo: where to look on narrow screens, where a landscape photo is cropped to a tall strip, and how much navy to
// lay over it so the white headline stays readable on the brighter photos
const LOOKS: Record<string, { focus: string; dim: string }> = {
  "kanyakumari-thiruvalluvar-statue": { focus: "object-[62%_50%]", dim: "bg-transparent" },
  "rameswaram-pamban-bridge": { focus: "object-[60%_50%]", dim: "bg-navy-950/20" },
  "chennai-marina-beach": { focus: "object-[25%_50%]", dim: "bg-navy-950/25" },
  "nilgiris-mountain-railway": { focus: "object-[20%_50%]", dim: "bg-navy-950/35" },
  "chennai-ripon-building": { focus: "object-[49%_50%]", dim: "bg-navy-950/40" },
};
const DEFAULT_LOOK = { focus: "object-center", dim: "bg-transparent" };

// The other photos are only fetched when the connection can afford them: not with Data Saver on, and not on a slow 2G or 3G connection
const canLoadMorePhotos = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection) return true;
  return !connection.saveData && !["slow-2g", "2g", "3g"].includes(connection.effectiveType ?? "");
};

// The home page background: Tamil Nadu's famous places, one after another. Fills the hero section it sits in, under the
// overlays that Hero adds, and shows which place is on screen (with dots to pick another) on large screens.
export default function HeroBackdrop() {
  const reduceMotion = useReducedMotion();
  const [slide, setSlide] = useState({ active: 0, previous: -1 });
  const [othersLoading, setOthersLoading] = useState(false);
  const [paused, setPaused] = useState(false);
  const photos = useRef<(HTMLImageElement | null)[]>([]);
  const current = HERO_SLIDES[slide.active];

  const show = (index: number) =>
    setSlide((now) => (now.active === index ? now : { active: index, previous: now.active }));

  // The first photo is the one the page waits for. The others start downloading a moment later, if the connection allows;
  // otherwise the page keeps the first photo and there is nothing to switch between.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (canLoadMorePhotos()) setOthersLoading(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  // Move on to the next place on a timer. It holds back while the next photo is still downloading, while the visitor
  // points at the controls, or while the tab is in the background. Visitors who ask for reduced motion get no timer.
  useEffect(() => {
    if (reduceMotion || paused || !othersLoading) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSlide((now) => {
        const next = (now.active + 1) % HERO_SLIDES.length;
        if (!photos.current[next]?.complete) return now;
        return { active: next, previous: now.active };
      });
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused, othersLoading, slide.active]);

  // Once the new photo has fully faded in, the one behind it can go
  useEffect(() => {
    if (slide.previous < 0) return;
    const timer = window.setTimeout(() => {
      setSlide((now) => (now.previous < 0 ? now : { ...now, previous: -1 }));
    }, FADE_MS + 200);
    return () => window.clearTimeout(timer);
  }, [slide.active, slide.previous]);

  return (
    <>
      {/* The photos sit on top of each other: the new one fades in over the one before it, and each drifts slowly while on screen */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((place, index) => {
          if (index > 0 && !othersLoading) return null;
          const look = LOOKS[place.id] ?? DEFAULT_LOOK;
          const isActive = index === slide.active;
          const isPrevious = index === slide.previous;
          return (
            <div
              key={place.id}
              className={`absolute inset-0 transition-opacity ease-in-out ${
                isActive ? "z-20 opacity-100" : isPrevious ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
              style={{ transitionDuration: `${FADE_MS}ms` }}
            >
              <Photo
                src={place.image}
                widths={[1280]}
                alt=""
                loading="eager"
                fetchPriority={index === 0 ? "high" : "low"}
                imgRef={(element) => {
                  photos.current[index] = element;
                }}
                className={`h-full w-full object-cover ${look.focus} lg:object-center ${
                  isActive || isPrevious ? "animate-hero-zoom" : ""
                }`}
              />
              <div className={`absolute inset-0 ${look.dim}`}></div>
            </div>
          );
        })}
      </div>

      {/* Which place is on screen, and dots to pick another. It sits near the bottom of the first screen and is left out on small screens. */}
      <div
        className={`absolute right-12 z-20 hidden ${othersLoading ? "lg:block" : ""}`}
        style={{ top: "calc(100svh - 8.5rem)" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="flex items-center gap-4 rounded-full bg-navy-950/45 py-1.5 pl-4 pr-3 text-sm text-white ring-1 ring-white/15 backdrop-blur-md">
          <span className="flex min-w-[8.5rem] items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold-300" />
            <m.span
              key={current.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-medium"
            >
              {current.location}
            </m.span>
          </span>

          <div className="flex items-center" role="group" aria-label="Tamil Nadu places shown in the background">
            {HERO_SLIDES.map((place, index) => (
              <button
                key={place.id}
                type="button"
                onClick={() => show(index)}
                aria-label={`Show ${place.title}`}
                aria-current={index === slide.active}
                className="group flex h-7 cursor-pointer items-center px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    index === slide.active ? "w-6 bg-gold-400" : "w-1.5 bg-white/45 group-hover:bg-white/80"
                  }`}
                ></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
