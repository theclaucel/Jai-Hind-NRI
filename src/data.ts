import { ServiceGroup, PlaceItem, PropertyTypeItem, TrustItem, HowItWorksStep, WorkKind, WorkSite, FaqItem } from "./types";

// Business phone number, set in this one place: shown on the site and used by every WhatsApp link
export const CONTACT_PHONE = "+91 99417 75253";
export const CONTACT_PHONE_2 = "+91 96000 62456";
export const CONTACT_EMAIL = "jaihindnriservices@gmail.com";
export const CONTACT_ADDRESS_LINES = ["328 11th Street", "Venkatachalam Nagar", "Thirumullaivoyal", "Chennai - 600 062"];

// WhatsApp click-to-chat link to CONTACT_PHONE with a pre-filled message (WhatsApp wants digits only)
export const getWhatsAppUrl = (message: string) =>
  `https://api.whatsapp.com/send?phone=${CONTACT_PHONE.replace(/\D/g, "")}&text=${encodeURIComponent(message)}`;

export const TRUST_ITEMS: TrustItem[] = [
  {
    id: "regular-inspection",
    title: "Regular Property Inspection",
    description: "Scheduled physical visits to check structural health, dampness, and perimeter safety.",
    iconName: "Eye",
  },
  {
    id: "repair-maintenance",
    title: "Repair & Maintenance",
    description: "Proactive, reliable fixes from electrical systems and plumbing to masonry & roofing.",
    iconName: "Wrench",
  },
  {
    id: "photo-video-updates",
    title: "Photo & Video Updates",
    description: "Live proof-of-status, detailed video logs, and inspection reports shared straight to your phone.",
    iconName: "Camera",
  },
  {
    id: "trusted-local-support",
    title: "Trusted Local Support",
    description: "Seasoned on-ground professionals and legal/verification support available inside Tamil Nadu.",
    iconName: "ShieldCheck",
  },
  {
    id: "emergency-handling",
    title: "Emergency Handling",
    description: "Prompt responses to climate wear & tear, pipe bursts, storms, or security concerns.",
    iconName: "AlertTriangle",
  },
  {
    id: "transparent-service",
    title: "Transparent Service",
    description: "No hidden costs. Completely digitized quotes, progress logs, and automated invoices.",
    iconName: "FileCheck",
  },
];

// Services menu: four pages, each opened from the Services dropdown (services/<id>.html) and made of the topics listed here
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "property-management",
    title: "Property Management Services",
    tagline: "From assessing the house to sourcing and managing tenants.",
    intro: "Whether you want to let a house or flat, or simply keep it in good order, we look after the whole cycle: assessing the property, working out what it can earn, preparing it for tenants and managing the tenancy.",
    topicsHeading: "What we cover",
    iconName: "Building2",
    showPropertyTypes: true,
    topics: [
      {
        title: "Assessment of the house",
        description: "We inspect the property from top to bottom and report on its condition, so you know where it stands before any decision is made.",
        iconName: "ClipboardCheck",
      },
      {
        title: "Ascertaining rental potential",
        description: "We work out what rent your house or flat can realistically earn in its location and condition.",
        iconName: "TrendingUp",
      },
      {
        title: "Enhancing rental value",
        description: "We suggest and carry out improvements that raise the rent a property can command, such as repairs, repainting and better fittings.",
        iconName: "IndianRupee",
      },
      {
        title: "Listing all repair works to be done, and their completion",
        description: "We list every repair the property needs, agree the work with you and see each item through to completion.",
        iconName: "ListChecks",
      },
      {
        title: "Tenant sourcing",
        description: "We find and shortlist suitable tenants for your property.",
        iconName: "Users",
      },
      {
        title: "Tenant management",
        description: "Once tenants move in, we are their contact for requests and problems, and we keep you informed.",
        iconName: "UserCheck",
      },
      {
        title: "Other property management services",
        description: "Anything else your property needs while you are away, such as regular checks, upkeep and local paperwork. Tell us what you need and we will tell you what we can do.",
        iconName: "Home",
      },
    ],
  },
  {
    id: "new-construction",
    title: "New Building Construction",
    tagline: "Construction of houses and flats, from the first plan to the approvals.",
    intro: "We build houses and flats, and take care of everything around the build: planning, costing, selling the units and obtaining every statutory approval the construction needs.",
    topicsHeading: "Everything a full building construction includes",
    iconName: "HardHat",
    bannerImage: "images/banner/new-construction",
    topics: [
      {
        title: "Site study and soil testing",
        description: "Checking the plot, its boundaries, levels and soil, so the design and the foundation suit the ground.",
        iconName: "Map",
      },
      {
        title: "Planning and drawings",
        description: "Planning the layout and preparing the architectural and structural drawings before work begins.",
        iconName: "Ruler",
      },
      {
        title: "Statutory approvals",
        description: "Obtaining all types of statutory approvals the construction needs.",
        iconName: "FileCheck",
      },
      {
        title: "Costing and budget",
        description: "Working out what the construction will cost, with the materials listed, so the budget is clear from the start.",
        iconName: "Calculator",
      },
      {
        title: "Site clearing and excavation",
        description: "Clearing the plot, marking out the building and digging for the foundation.",
        iconName: "HardHat",
      },
      {
        title: "Foundation and plinth",
        description: "Laying the footings and raising the plinth, with the steel and concrete checked at each step.",
        iconName: "Layers",
      },
      {
        title: "Structure: columns, beams and slabs",
        description: "Building the reinforced concrete frame and the floor and roof slabs, floor by floor.",
        iconName: "Building2",
      },
      {
        title: "Brickwork and plastering",
        description: "Raising the walls and finishing them smooth inside and out.",
        iconName: "Box",
      },
      {
        title: "Electrical works",
        description: "Wiring, switches, meter and panel boards, laid to the plan and tested before the walls are closed.",
        iconName: "Zap",
      },
      {
        title: "Plumbing and sanitary works",
        description: "Water supply, drainage, sewer connection, tanks and bathroom fittings.",
        iconName: "Wrench",
      },
      {
        title: "Flooring and tiling",
        description: "Floors, skirting, kitchen and bathroom tiles, and the staircase.",
        iconName: "PackageCheck",
      },
      {
        title: "Doors, windows and woodwork",
        description: "Frames, doors, windows, grills, cupboards and other carpentry.",
        iconName: "Hammer",
      },
      {
        title: "Waterproofing",
        description: "Sealing the terrace, bathrooms and other wet areas so the building stays dry.",
        iconName: "ShieldCheck",
      },
      {
        title: "Painting and finishing",
        description: "Putty, primer and paint, then the final touches that make the building ready to live in.",
        iconName: "Paintbrush",
      },
      {
        title: "Quality checks and progress reports",
        description: "Checking the work at every stage and sending the owner photos and videos of it.",
        iconName: "ClipboardCheck",
      },
      {
        title: "Handover and documents",
        description: "Final inspection, cleaning, the keys, and the completion papers and approvals in order.",
        iconName: "KeyRound",
      },
      {
        title: "Selling of units",
        description: "Selling the units built in the project.",
        iconName: "Handshake",
      },
    ],
  },
  {
    id: "renovation-repair",
    title: "Building Renovation, Modification & Repair",
    tagline: "Renovating, modifying and repairing buildings, from civil to electrical works.",
    intro: "Buildings need renovation, changes and repairs from time to time. We plan and manage the work, from monsoon damage to modern remodels, so it is finished properly.",
    topicsHeading: "Works we take up",
    iconName: "Hammer",
    bannerImage: "images/banner/renovation-repair",
    topics: [
      {
        title: "Renovation",
        description: "Modernising older buildings: repainting, flooring, kitchens and bathrooms, and complete room remodelling.",
        iconName: "Paintbrush",
      },
      {
        title: "Modification",
        description: "Changing an existing building to suit new needs, such as layout changes and extensions.",
        iconName: "PencilRuler",
      },
      {
        title: "Civil repairs",
        description: "Masonry, damp proofing and waterproofing, wall plastering, tiling and leak prevention.",
        iconName: "Hammer",
      },
      {
        title: "Electrical repairs",
        description: "Wiring overhauls, faulty panel and breaker repairs, voltage stabilizers and safety checks.",
        iconName: "Zap",
      },
      {
        title: "Mechanical and plumbing repairs",
        description: "Water pumps, overhead tank piping, plumbing, AC tune-ups and generator upkeep.",
        iconName: "Settings",
      },
    ],
  },
  {
    id: "other-services",
    title: "Other Services",
    tagline: "Property deals, industrial sheds and vendor follow-up.",
    intro: "Beyond managing, building and repairing, we also help with buying and selling property, with industrial buildings, and with following up suppliers of engineering parts.",
    topicsHeading: "What else we do",
    iconName: "Briefcase",
    bannerImage: "images/banner/other-services",
    topics: [
      {
        title: "Buying and selling of flats, houses and plots",
        description: "Help with buying or selling a flat, a house or a plot.",
        iconName: "Handshake",
      },
      {
        title: "Industrial sheds and godowns",
        description: "Construction and maintenance of large industrial sheds and godowns.",
        iconName: "Warehouse",
      },
      {
        title: "Vendor follow-up",
        description: "Process sourcing and follow-up with vendors, including packing and inspection of all types of mechanical engineering parts, components, sub-assemblies, machines and similar items.",
        iconName: "PackageCheck",
      },
      {
        title: "Building construction, modification and repair",
        description: "Construction, modification, repair and renovation of buildings.",
        iconName: "Building2",
      },
    ],
  },
];

// The "our work across Tamil Nadu" section groups the work into these kinds, one tab for each
export const WORK_KINDS: WorkKind[] = [
  {
    id: "works",
    title: "Our work",
    blurb: "",
    iconName: "HardHat",
  },
];

// The cities on that section's map, each with a short description of the work done there. The photos are stock pictures that
// illustrate the kind of work; they are not pictures of these cities or of particular jobs, so replace them with the
// company's own when there are some. Within a kind the cities are in the order the map visits them, from north to south.
export const WORK_SITES: WorkSite[] = [
  {
    id: "construction-chennai",
    kind: "works",
    district: "chennai",
    location: "Chennai",
    title: "New building construction",
    description: "Houses and flats built from the first plan to the approvals, with the owner following every stage in photos and videos.",
    image: "images/works/map-new-building",
    imageAlt: "A new house under construction, its front wall plastered and painted yellow",
  },
  {
    id: "construction-coimbatore",
    kind: "works",
    district: "coimbatore",
    location: "Coimbatore",
    title: "Building modification",
    description: "Changes to an existing building, planned and carried out safely, with the structure checked first.",
    image: "images/works/map-modification",
    imageAlt: "A block-walled extension being built beside a large industrial shed",
  },
  {
    id: "renovation-vellore",
    kind: "works",
    district: "vellore",
    location: "Vellore",
    title: "Renovation and repair",
    description: "Older buildings repaired, waterproofed and repainted so they are ready to use again.",
    image: "images/works/map-renovation",
    imageAlt: "A worker on a ladder painting the window trims of a two-storey building",
  },
  {
    id: "renovation-thanjavur",
    kind: "works",
    district: "salem",
    location: "Salem",
    title: "Interiors and finishing",
    description: "Flooring, staircases, doors, woodwork and paint, done properly and checked against what was agreed.",
    image: "images/works/map-finishing",
    imageAlt: "A house with bamboo scaffolding while its walls are plastered and finished",
  },
];

// The home page background shows these places. The photos come from Wikimedia Commons, and each entry keeps its author,
// licence and source link, although the pages do not show them. Three of the five are public domain or CC0 and need no
// credit; Marina Beach and the Nilgiri railway ask for one, so show it again if those photos stay.
export const TAMIL_NADU_PLACES: PlaceItem[] = [
  {
    id: "chennai-ripon-building",
    location: "Chennai",
    title: "Ripon Building",
    description: "Completed in 1913, the Ripon Building is the headquarters of the Greater Chennai Corporation. Its white Indo-Saracenic facade and clock tower have made it one of the best known landmarks of the city.",
    image: "images/tamil-nadu/chennai-ripon-building",
    imageAlt: "The white Ripon Building in Chennai with its clock tower, seen from the lawn under a blue sky",
    credit: {
      author: "Unknown author (public domain)",
      url: "https://commons.wikimedia.org/wiki/File:Ripon_Building_Chennai.JPG",
      license: "Public domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Licensing",
    },
  },
  {
    id: "kanyakumari-thiruvalluvar-statue",
    location: "Kanyakumari",
    title: "Thiruvalluvar Statue",
    description: "At the southern tip of mainland India, where the Bay of Bengal, the Arabian Sea and the Indian Ocean meet, a 133 foot statue of the Tamil poet Thiruvalluvar stands on a rock just off the shore, beside the Vivekananda Rock Memorial. Travellers come for the sunrise and the ferry out to the rocks.",
    image: "images/tamil-nadu/kanyakumari-thiruvalluvar-statue",
    imageAlt: "The Thiruvalluvar Statue and the Vivekananda Rock Memorial on rocks off Kanyakumari, with waves in the foreground",
    credit: {
      author: "Casual clicks",
      url: "https://commons.wikimedia.org/wiki/File:Kanyakumari_thiruvalluvar_statue_2020.jpg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  {
    id: "rameswaram-pamban-bridge",
    location: "Rameswaram",
    title: "Pamban Bridge",
    description: "The Pamban Bridge links the mainland with Rameswaram island across the Palk Strait. The railway bridge opened in 1914 and has a section that opens to let ships through, and the road bridge runs beside it.",
    image: "images/tamil-nadu/rameswaram-pamban-bridge",
    imageAlt: "The Pamban road bridge on tall piers beside the old railway bridge across the sea near Rameswaram",
    credit: {
      author: "Rudolph.A.furtado",
      url: "https://commons.wikimedia.org/wiki/File:%27Pamban_road_%26_rail_bridge%27.JPG",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  {
    id: "chennai-marina-beach",
    location: "Chennai",
    title: "Marina Beach",
    description: "Stretching along the Bay of Bengal, Marina Beach is one of the longest urban beaches in India. Evenings bring families out for a walk, with stalls selling sundal and bajji and the sound of the waves behind them.",
    image: "images/tamil-nadu/chennai-marina-beach",
    imageAlt: "Aerial view of Marina Beach in Chennai at dusk, with stalls and visitors along the sand",
    credit: {
      author: "Saiphani02",
      url: "https://commons.wikimedia.org/wiki/File:Marina_beach,_Chennai_aerial_view.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  {
    id: "nilgiris-mountain-railway",
    location: "The Nilgiris",
    title: "Nilgiri Mountain Railway",
    description: "The Nilgiri Mountain Railway climbs from Mettupalayam to Ooty over bridges, through tunnels and across forested hills. It is part of the Mountain Railways of India UNESCO World Heritage Site, and the hills it serves are known for tea and mist.",
    image: "images/tamil-nadu/nilgiris-mountain-railway",
    imageAlt: "A blue Nilgiri Mountain Railway train crossing a stone bridge through forest",
    badge: "UNESCO World Heritage Site",
    credit: {
      author: "Stephan Niewolik",
      url: "https://commons.wikimedia.org/wiki/File:Nilgiri_Mountain_Railway_on_Bridge,_May_2010.JPG",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
];

// The home page background changes between these places, all of them everyday landmarks rather than temples. The first
// photo is the one index.html preloads.
const HERO_SLIDE_IDS = [
  "kanyakumari-thiruvalluvar-statue",
  "rameswaram-pamban-bridge",
  "chennai-marina-beach",
  "nilgiris-mountain-railway",
  "chennai-ripon-building",
];
export const HERO_SLIDES: PlaceItem[] = HERO_SLIDE_IDS.flatMap((id) => TAMIL_NADU_PLACES.filter((place) => place.id === id));

export const PROPERTY_TYPES: PropertyTypeItem[] = [
  {
    id: "houses",
    name: "Houses",
    description: "Independent bungalows, villas, or traditional ancestral houses across suburbs and towns.",
    iconName: "Home",
  },
  {
    id: "villas",
    name: "Villas",
    description: "Luxury vacation estates, high-end gated villas, and sprawling leisure family getaways.",
    iconName: "Layers",
  },
  {
    id: "commercial-buildings",
    name: "Commercial Buildings",
    description: "Retail strip malls, showrooms, medical centers, multi-story stores, and high-street real estate.",
    iconName: "Building2",
  },
  {
    id: "office-spaces",
    name: "Office Spaces",
    description: "Corporate workspace floors, IT park suites, co-working facilities, and commercial office flats.",
    iconName: "Briefcase",
  },
  {
    id: "industrial-sheds",
    name: "Industrial Sheds",
    description: "Manufacturing yards, tech warehouses, storage facilities, and cold storage locations.",
    iconName: "Box",
  },
  {
    id: "vacant-lands",
    name: "Vacant Lands",
    description: "Investment plots, agricultural parcels, zoned industrial grounds, and family housing sites.",
    iconName: "Map",
  },
];

// The steps of working with us, shown on the home page
export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    title: "Tell us about your property",
    description: "Send the location and what you need on WhatsApp or through the contact form.",
  },
  {
    stepNumber: 2,
    title: "We visit and advise",
    description: "Our local team inspects the property and tells you what it needs, with photos of what they find.",
  },
  {
    stepNumber: 3,
    title: "You approve the plan",
    description: "We share the options and a quotation, and start the work only when you agree.",
  },
  {
    stepNumber: 4,
    title: "We work and keep you updated",
    description: "Photos and videos reach your WhatsApp as the work goes on, so you can follow it from abroad.",
  },
];

// The questions owners abroad ask most, shown on the home page and given to search engines. The answers stay general;
// the details are settled for each property.
export const FAQS: FaqItem[] = [
  {
    question: "I live abroad. Can you look after my property in Tamil Nadu?",
    answer: "Yes. Tell us where the property is and what it needs. We handle inspections, repairs, tenants and other work locally, and keep you updated with photos and videos on WhatsApp.",
  },
  {
    question: "How will I know what is happening at my property?",
    answer: "After each visit or job we send photos and videos to your WhatsApp, with a short note on what we found and what was done.",
  },
  {
    question: "Which services do you offer?",
    answer: "Property management (assessment, rental potential, tenant sourcing and tenant management), new building construction, renovation and repair works, and other services such as buying and selling flats, houses and plots, and industrial sheds.",
  },
  {
    question: "Can you help me rent out my house or flat?",
    answer: "Yes. We assess the property, work out its rental potential, list the repairs needed, find tenants and manage the tenancy for you.",
  },
  {
    question: "Do you work only in one city?",
    answer: "We work in Tamil Nadu. Tell us the location of your property and we will confirm whether we can take it on.",
  },
  {
    question: "How do I get a quotation?",
    answer: "Send us a message on WhatsApp or use the contact form with the property location and what you need. We will explain the options and the cost.",
  },
];
