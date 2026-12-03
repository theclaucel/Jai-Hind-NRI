// The Our works page: two case studies, each with the photo of the project and a description of how it was done, and a few
// before and after works. `photo`, `before` and `after` are paths like images/works/kovai-flat-1 (put the picture in
// source-images/works/ and run `npm run images`); until one is given the page shows a "photo coming soon" panel.
// Entries marked `sample: true` are drafts excluded from public pages.
export interface CaseStudy {
  id: string;
  title: string;
  kind: string;
  location?: string;
  summary: string;
  // How the work was done, one step per line
  steps: string[];
  photo?: string;
  photoAlt?: string;
  sample?: boolean;
}

export interface BeforeAfterWork {
  id: string;
  title: string;
  text: string;
  before?: string;
  after?: string;
  sample?: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-valasaravakkam-house",
    title: "A 20-year-old house earning ₹42,000 a month",
    kind: "Property management",
    location: "Valasaravakkam, Chennai",
    summary:
      "We don't just maintain your property: we genuinely try to raise its value in the market, at less cost. The owner of this 20-year-old residential house wanted rental income for two years, after which the house would be demolished and rebuilt.",
    steps: [
      "Ground floor (no drainage and no water connection): only minimal repairs, then let to a TV-serial production office at ₹20,000 a month.",
      "First floor: some repairs, then let to a family at ₹22,000 a month.",
      "Together the two floors give the owner ₹42,000 a month until the house is rebuilt.",
    ],
    photo: "images/works/valasaravakkam-house",
    photoAlt: "The two-storey house in Valasaravakkam",
  },
  // Removed for now, to be added back later:
  // {
  //   id: "case-renovation",
  //   title: "Renovating an old house before it was let",
  //   kind: "Renovation and repair",
  //   summary: "An ageing house repaired and repainted so that it could be rented, with every job listed and checked.",
  //   steps: [
  //     "We inspected the house and listed every repair with its cost.",
  //     "The work followed a sensible order: waterproofing, plumbing, electrical work and finally painting.",
  //     "Each job was photographed before and after.",
  //     "The owner received a complete record of what was done.",
  //   ],
  //   sample: true,
  // },
];

export const BEFORE_AFTER: BeforeAfterWork[] = [
  {
    id: "ba-rent-hike",
    title: "NRI property before and after renovation",
    text: "25% hike in rent achieved.",
    before: "images/works/ba-rent-before",
    after: "images/works/ba-rent-after",
  },
  {
    id: "ba-porch-floor",
    title: "Porch flooring replaced",
    text: "The old broken tiles were taken out and a new floor was laid.",
    before: "images/works/ba-floor-before",
    after: "images/works/ba-floor-after",
  },
  {
    id: "ba-room-floor",
    title: "Room flooring and re-tiling",
    text: "The old floor was broken up and levelled, then a new tiled floor was laid.",
    before: "images/works/ba-room-floor-before",
    after: "images/works/ba-room-floor-after",
  },
  {
    id: "ba-electrical",
    title: "Electrical meter board rewiring",
    text: "A tangled, unsafe meter board was rewired with new breakers and neat, labelled wiring.",
    before: "images/works/ba-electrical-before",
    after: "images/works/ba-electrical-after",
  },
];
