import {
  BlogArticle,
  FaqItem,
  GalleryItem,
  NavItem,
  ServiceItem,
} from '../types';

export const BUSINESS_INFO = {
  legalName: 'Burke Striping and Maintenance, LLC',
  shortName: 'Burke Striping',
  streetAddress: '10545 Bowens Mill Rd',
  cityStateZip: 'Broxton, GA 31519',
  fullAddress: '10545 Bowens Mill Rd, Broxton, GA 31519',
  phoneDisplay: '(912) 592-8126',
  phoneHref: 'tel:+19125928126',
  email: 'burkestripingandmaintenance@gmail.com',
  emailHref: 'mailto:burkestripingandmaintenance@gmail.com',
  hoursSummary: 'Monday – Saturday: 9:00 AM – 5:00 PM',
  hoursDays: 'Monday – Saturday',
  hoursTime: '9:00 AM – 5:00 PM',
  sundayHours: 'Sunday: Closed',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'Burke Striping & Maintenance, LLC | Pavement Striping & Sealcoating',
    description:
      'Precision parking lot striping, thermoplastic road markings, asphalt sealcoating, and concrete patch repair from Burke Striping and Maintenance, LLC in Broxton, GA.',
  },
  {
    id: 'about',
    label: 'About Us',
    title: 'About Us | Burke Striping & Maintenance, LLC',
    description:
      'Learn about Burke Striping and Maintenance, LLC in Broxton, Georgia—committed to safe, functional, and durable paved surfaces.',
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Pavement Services | Burke Striping & Maintenance, LLC',
    description:
      'Explore parking lot striping, thermoplastic line marking, asphalt sealcoating, crack sealing, and asphalt & concrete patch repair services.',
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects & Gallery | Burke Striping & Maintenance, LLC',
    description:
      'View pavement striping, thermoplastic crosswalks, sealcoating, ADA stall marking, and surface repair examples.',
  },
  {
    id: 'faq',
    label: 'FAQ',
    title: 'Frequently Asked Questions | Burke Striping & Maintenance, LLC',
    description:
      'Answers to common questions on parking lot striping, thermoplastic markings, asphalt sealcoating, repairs, and estimates.',
  },
  {
    id: 'blog',
    label: 'Blog',
    title: 'Pavement Maintenance Guides | Burke Striping & Maintenance, LLC',
    description:
      'Practical guides on parking lot safety, thermoplastic durability, asphalt sealcoating protection, and crack and pothole maintenance.',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Request an Estimate | Burke Striping & Maintenance, LLC',
    description:
      'Contact Burke Striping and Maintenance, LLC at (912) 592-8126 or 10545 Bowens Mill Rd, Broxton, GA 31519 for a pavement estimate.',
  },
];

export const IMAGES = {
  logo: '/assets/aistudio/image_7c7052bd.png',
  heroLot: '/assets/aistudio/commercial_lot_trailer.png',
  adaParkingLot: '/assets/aistudio/image_cac508dd.png',
  striperLot: '/assets/aistudio/image_8b8af824.png',
  drivewaySealcoat: '/assets/aistudio/image_ae373c15.png',
  crewPortrait: '/assets/aistudio/image_f9335508.png',
  sealcoatTankPortrait: '/assets/aistudio/image_425b22a8.png',
  beforeDriveway: '/assets/aistudio/image_42750d03.png',
  afterDriveway: '/assets/aistudio/image_d0c0928b.png',
  thermoplasticRoad:
    '/src/assets/images/service_thermoplastic_road_1797011133658.jpg',
  asphaltPatching:
    '/src/assets/images/service_asphalt_patching_1797011134434.jpg',
};

export const BEFORE_AFTER_SEALCOAT = {
  title: 'Private Driveway Sealcoating Transformation',
  location: 'Before & After Field Work',
  description:
    'Weathered, oxidized asphalt with surface cracking transformed with thorough prep and protective sealcoating for a deep, uniform finish.',
  beforeImage: IMAGES.beforeDriveway,
  beforeAlt:
    'Before sealcoating: faded grey cracked asphalt driveway with Burke Striping truck parked alongside',
  afterImage: IMAGES.afterDriveway,
  afterAlt:
    'After sealcoating: freshly sealed deep black smooth asphalt driveway',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'parking-lot-striping',
    number: '01',
    category: 'striping',
    categoryLabel: 'Striping & Layout',
    title: 'Parking Lot & Road Striping',
    summary:
      'Precision line striping for commercial parking areas, driveways, and roadways designed to improve traffic flow, vehicle capacity, and pedestrian safety.',
    details:
      'Faded or poorly laid-out lines create confusion and congestion. Using commercial airless striping equipment and crisp traffic coatings, we lay out and refresh parking stalls, directional arrows, ADA spaces, and loading zones with clean geometric alignment.',
    applications: [
      'New parking lot layout and re-striping over fresh sealcoat',
      'ADA accessible parking stalls, access aisles, and symbols',
      'Fire lane curbs, no-parking zones, and pedestrian crosswalks',
      'Directional arrows, stop bars, and commercial traffic flow markings',
    ],
    image: IMAGES.adaParkingLot,
    imageAlt:
      'Freshly striped commercial parking lot with crisp white stalls and ADA accessible parking markings by Burke Striping',
  },
  {
    id: 'thermoplastic-striping',
    number: '02',
    category: 'striping',
    categoryLabel: 'High-Visibility Marking',
    title: 'Thermoplastic Line Striping',
    summary:
      'Thick, durable, and highly visible thermoplastic markings engineered for roadways, intersections, crosswalks, and high-traffic corridors.',
    details:
      'When standard traffic paint wears down too quickly under heavy vehicles, thermoplastic line marking provides superior longevity and nighttime retroreflectivity. Applied hot so it bonds tightly with the asphalt surface, thermoplastic keeps vital roadway and pedestrian markings readable.',
    applications: [
      'Highway edge lines, centerlines, and lane dividers',
      'High-visibility pedestrian crosswalk bars and school or plaza crossings',
      'Stop bars, turn arrows, and intersection legends',
      'High-traffic commercial entrances and drive lanes',
    ],
    image: IMAGES.thermoplasticRoad,
    imageAlt:
      'Close-up of bright yellow and white thermoplastic roadway stripes and crosswalk bars on dark asphalt',
  },
  {
    id: 'asphalt-sealcoating',
    number: '03',
    category: 'sealcoating',
    categoryLabel: 'Surface Protection',
    title: 'Asphalt Sealcoating',
    summary:
      'Protective sealcoat application that shields asphalt pavement from UV rays, water penetration, oil spills, and daily wear while restoring a deep black finish.',
    details:
      'Unsealed asphalt dries out, oxidizes in the Georgia sun, and allows moisture to seep into the base. Sealcoating forms a tough, weather-resistant barrier across commercial lots and drives, extending pavement lifespan and creating a clean backdrop for bright new striping.',
    applications: [
      'Surface cleaning and preparation prior to sealer application',
      'Uniform protective sealcoating across commercial lots and driveways',
      'Protection against sun oxidation, rain intrusion, and surface raveling',
      'Rich, dark finish that enhances property curb appeal',
    ],
    image: IMAGES.drivewaySealcoat,
    imageAlt:
      'Freshly sealcoated smooth black asphalt driveway protected with caution tape',
  },
  {
    id: 'asphalt-maintenance-crack-sealing',
    number: '04',
    category: 'repair',
    categoryLabel: 'Preventive Care',
    title: 'Asphalt Maintenance & Crack Sealing',
    summary:
      'Proactive pavement maintenance including crack sealing and routine surface care to stop minor fissures from turning into costly structural failures.',
    details:
      'Small surface cracks let rainwater reach the sub-base, weakening the pavement structure beneath traffic loads. By addressing cracks early and keeping drainage paths and surface markings maintained, property owners avoid premature resurfacing.',
    applications: [
      'Crack cleaning and hot or cold sealant application',
      'Preventive maintenance planning before sealcoating',
      'Trip-hazard reduction along walkways and parking lanes',
      'Scheduled upkeep for commercial and multi-tenant lots',
    ],
    image: IMAGES.striperLot,
    imageAlt:
      'Commercial parking lot sealcoated and freshly striped with Burke Striping airless line striper in foreground',
  },
  {
    id: 'asphalt-concrete-patching',
    number: '05',
    category: 'repair',
    categoryLabel: 'Structural Repair',
    title: 'Asphalt & Concrete Patch Work',
    summary:
      'Targeted asphalt and concrete patching to eliminate potholes, broken edges, and deteriorated sections so surfaces stay level, safe, and durable.',
    details:
      'Damaged areas around dumpster pads, loading zones, drive aprons, and aging lots present hazards to vehicles and pedestrians alike. We remove failed material, square and prepare the repair area, and compact smooth, flush patches built for daily traffic.',
    applications: [
      'Pothole repair and deteriorated asphalt cut-and-patch work',
      'Concrete surface patching along aprons, curbs, and walkways',
      'Smooth transition leveling to eliminate standing water and hazards',
      'Pre-sealcoat structural repairs to prepare aging parking lots',
    ],
    image: IMAGES.asphaltPatching,
    imageAlt:
      'Precision saw-cut and compacted flush asphalt patch repair on a commercial driveway',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'commercial-lot-trailer-project',
    title: 'Full Commercial Lot Sealcoating & Re-Striping',
    category: 'striping',
    categoryLabel: 'Asphalt Striping',
    surfaceType: 'Sealcoated Commercial Lot',
    description:
      'Expansive commercial parking lot completed with fresh dark asphalt sealcoat, bright white parking stalls, striped safety islands, and directional traffic arrows.',
    highlights: [
      'Clean white stall layout and hatched safety zones',
      'Fresh directional arrows guiding lot circulation',
      'Completed on site by our Broxton striping rig',
    ],
    image: IMAGES.heroLot,
    imageAlt:
      'Freshly sealcoated and striped commercial parking lot with the Burke Striping and Maintenance truck and trailer on site',
  },
  {
    id: 'ada-parking-lot-layout',
    title: 'ADA Accessible Parking Stalls & Striping Layout',
    category: 'ada',
    categoryLabel: 'ADA Compliance',
    surfaceType: 'Commercial Parking Area',
    description:
      'Freshly striped commercial lot featuring bright white accessible parking symbols, hatched access aisles, and uniform stall alignment alongside concrete wheel stops.',
    highlights: [
      'Crisp accessible parking stencil and hatched aisle',
      'High-contrast white stall striping',
      'Clean edge alignment along perimeter curbing',
    ],
    image: IMAGES.adaParkingLot,
    imageAlt:
      'Completed commercial parking lot with crisp white stalls and ADA accessible stall marking',
  },
  {
    id: 'church-commercial-striper-job',
    title: 'Sealcoated Lot & Airless Line Striping Application',
    category: 'striping',
    categoryLabel: 'Asphalt Striping',
    surfaceType: 'Commercial & Institutional Lot',
    description:
      'Fresh crack-sealed and sealcoated parking lot striped cleanly with our commercial airless line-striping machine for sharp, uniform stall boundaries.',
    highlights: [
      'Crack-filled and freshly sealcoated base',
      'Razor-sharp white lane and stall lines',
      'Consistent spacing across main and side aisles',
    ],
    image: IMAGES.striperLot,
    imageAlt:
      'Newly sealcoated parking lot with fresh white stripes and airless line striper in foreground',
  },
  {
    id: 'driveway-sealcoating-finish',
    title: 'Protective Asphalt Driveway Sealcoating',
    category: 'sealcoating',
    categoryLabel: 'Sealcoating',
    surfaceType: 'Asphalt Driveway',
    description:
      'Uniform protective sealcoating applied across a long curved asphalt driveway, cordoned off with caution tape during curing to ensure a clean, durable finish.',
    highlights: [
      'Full-length protective bitumen coat',
      'Clean edge work along grass shoulders',
      'Blocked off cleanly during cure window',
    ],
    image: IMAGES.drivewaySealcoat,
    imageAlt:
      'Freshly sealcoated dark curved asphalt driveway marked with yellow caution tape',
  },
  {
    id: 'thermoplastic-crosswalk-roadway',
    title: 'Thermoplastic Double-Yellow & Crosswalk Markings',
    category: 'thermoplastic',
    categoryLabel: 'Thermoplastic',
    surfaceType: 'High-Traffic Roadway Asphalt',
    description:
      'Thick, high-visibility yellow centerline and white pedestrian crosswalk bars designed to hold crisp edges under continuous roadway vehicle traffic.',
    highlights: [
      'Heavy-duty thermoplastic bond',
      'Sharp geometric line edges',
      'High daytime and nighttime visibility',
    ],
    image: IMAGES.thermoplasticRoad,
    imageAlt:
      'Thermoplastic yellow double centerlines and white pedestrian crosswalk stripes on asphalt roadway',
  },
  {
    id: 'flush-asphalt-patch',
    title: 'Saw-Cut Commercial Driveway Patch Repair',
    category: 'repair',
    categoryLabel: 'Asphalt & Concrete Repair',
    surfaceType: 'Asphalt & Concrete Transition',
    description:
      'Squared saw-cut excavation and compacted asphalt patch restoring a smooth, hazard-free driving surface along an adjacent concrete slab.',
    highlights: [
      'Clean saw-cut repair perimeter',
      'Compacted flush surface grade',
      'Eliminates pothole and trip hazards',
    ],
    image: IMAGES.asphaltPatching,
    imageAlt:
      'Precision rectangular asphalt patch repair sitting flush beside concrete pavement',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'estimates',
    categoryLabel: 'Estimates & Scheduling',
    question: 'How do I request an estimate from Burke Striping and Maintenance?',
    answer:
      'You can call us directly at (912) 592-8126, email burkestripingandmaintenance@gmail.com, or submit your project details through the Contact page on this site. We review your surface type, scope of work, and schedule to provide a clear, straightforward estimate.',
  },
  {
    id: 'faq-2',
    category: 'estimates',
    categoryLabel: 'Estimates & Scheduling',
    question: 'What are your operating hours and where are you located?',
    answer:
      'Burke Striping and Maintenance, LLC is located at 10545 Bowens Mill Rd, Broxton, GA 31519. Our regular working hours are Monday through Saturday, 9:00 AM to 5:00 PM. Reach out to discuss scheduling that minimizes disruption to your business or traffic flow.',
  },
  {
    id: 'faq-3',
    category: 'striping',
    categoryLabel: 'Striping & Thermoplastic',
    question: 'What is the difference between standard parking lot paint and thermoplastic striping?',
    answer:
      'Standard traffic paint is ideal for most commercial parking lots, stalls, and low-speed zones, offering clean visibility and cost-effective maintenance. Thermoplastic striping is heated and bonded directly to asphalt, creating a thicker, longer-lasting marking built for roadways, intersections, crosswalks, and high-traffic corridors.',
  },
  {
    id: 'faq-4',
    category: 'striping',
    categoryLabel: 'Striping & Thermoplastic',
    question: 'Can you re-stripe an existing parking lot or design a new layout?',
    answer:
      'Yes. We handle both re-striping over existing layouts (or freshly sealcoated surfaces) and laying out new parking stalls, directional arrows, fire lanes, crosswalks, and ADA accessible spaces to keep traffic organized and safe.',
  },
  {
    id: 'faq-5',
    category: 'sealcoating',
    categoryLabel: 'Sealcoating',
    question: 'Why should commercial asphalt parking lots be sealcoated?',
    answer:
      'Asphalt naturally oxidizes when exposed to sunlight, water, and automotive fluids, which turns the surface brittle and grey over time. Sealcoating applies a protective barrier that slows oxidation, blocks moisture intrusion, resists surface wear, and restores a clean black appearance.',
  },
  {
    id: 'faq-6',
    category: 'sealcoating',
    categoryLabel: 'Sealcoating',
    question: 'Should repairs and crack sealing be done before sealcoating?',
    answer:
      'Yes. Sealcoating protects healthy pavement, so existing cracks, potholes, or deteriorated spots should be sealed or patched first. Preparing and repairing the surface beforehand ensures a smooth, uniform sealcoat finish and longer-lasting protection.',
  },
  {
    id: 'faq-7',
    category: 'repair',
    categoryLabel: 'Asphalt Repair',
    question: 'What types of asphalt and concrete repair work do you handle?',
    answer:
      'We provide preventive asphalt maintenance such as crack sealing as well as structural asphalt and concrete patch work for potholes, broken edges, and worn commercial drive areas to remove hazards and prevent water from damaging the base.',
  },
  {
    id: 'faq-8',
    category: 'striping',
    categoryLabel: 'Striping & Thermoplastic',
    question: 'How should we prepare our parking lot before striping or sealcoating?',
    answer:
      'Clear vehicles from the work zone, turn off nearby irrigation sprinklers so the asphalt stays dry, and let us know about delivery or operating schedules in advance. Our team will walk through site preparation and traffic barricading details with you before work begins.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'sealcoating-extends-pavement-life',
    topic: 'Asphalt Protection',
    readTime: '4 min read',
    title: 'How Asphalt Sealcoating Protects Commercial Lots from Sun and Water',
    excerpt:
      'Unsealed asphalt ages quickly under Georgia sun and heavy rain. Learn how timely sealcoating creates a protective barrier and prepares your lot for crisp striping.',
    image: IMAGES.drivewaySealcoat,
    imageAlt: 'Freshly sealcoated smooth black asphalt driveway beside green turf',
    sections: [
      {
        heading: 'Why Bare Asphalt Deteriorates',
        body: 'From the day new asphalt is paved, ultraviolet rays begin drying out the liquid binder that holds aggregate stone together. As the surface turns grey and brittle, tiny hairline cracks form and allow rainwater to seep downward into the base layer.',
      },
      {
        heading: 'What a Protective Sealcoat Does',
        body: 'A properly applied asphalt sealcoat shields the top surface against UV oxidation, rain intrusion, and minor fluid drips. Just as importantly, it fills tiny surface pores to slow raveling and restore a deep, uniform black finish.',
      },
      {
        heading: 'Pairing Sealcoating with Fresh Line Striping',
        body: 'Once a lot is cleaned, repaired, and sealcoated, fresh white and construction-yellow parking lines stand out dramatically. High contrast helps drivers locate stalls quickly and keeps pedestrian crosswalks unmistakable.',
      },
    ],
    takeaway:
      'Regular sealcoating paired with fresh line marking protects your pavement investment and maintains a clean, organized first impression for customers.',
  },
  {
    id: 'thermoplastic-vs-traffic-paint',
    topic: 'Line Marking Guide',
    readTime: '4 min read',
    title: 'Thermoplastic Line Striping vs. Traffic Paint: Choosing the Right Marking',
    excerpt:
      'Not every paved surface sees the same wear. Understanding where thermoplastic excels compared to standard traffic paint helps maximize visibility and value.',
    image: IMAGES.thermoplasticRoad,
    imageAlt: 'Yellow and white thermoplastic roadway lines and crosswalk markings',
    sections: [
      {
        heading: 'Where Standard Traffic Paint Works Best',
        body: 'Commercial parking stalls, low-speed drive aisles, and routine lot refreshes are typically ideal candidates for high-grade traffic paint. It dries quickly, produces razor-sharp edges, and keeps parking zones well defined.',
      },
      {
        heading: 'Built for High-Traffic Roadways & Crosswalks',
        body: 'Roadways, highway edges, busy commercial entrances, stop bars, and pedestrian crosswalks endure constant braking and turning tires. Thermoplastic line marking is heated and fused to the asphalt surface so it resists abrasion far longer than conventional paint.',
      },
      {
        heading: 'Daytime & Nighttime Visibility',
        body: 'Thick thermoplastic profiles paired with reflective glass beads provide strong visibility in daylight, rain, and headlights—keeping drivers and pedestrians aligned at critical intersections.',
      },
    ],
    takeaway:
      'Matching the right marking material to the traffic volume of each zone delivers clearer safety lines and fewer interruptions over time.',
  },
  {
    id: 'crack-sealing-and-patch-work',
    topic: 'Preventive Repair',
    readTime: '3 min read',
    title: 'Why Fixing Small Cracks and Potholes Early Saves Major Pavement Costs',
    excerpt:
      'Potholes start as small unsealed cracks. Addressing damaged asphalt and concrete early keeps surfaces level, safe, and structurally sound.',
    image: IMAGES.asphaltPatching,
    imageAlt: 'Smooth rectangular asphalt patch repair integrated into commercial pavement',
    sections: [
      {
        heading: 'Water Is Pavement’s Biggest Enemy',
        body: 'When cracks open in asphalt or concrete joints, surface water travels straight into the supporting gravel base. Under vehicle weight, that softened base shifts and causes the pavement above it to break apart.',
      },
      {
        heading: 'Crack Sealing vs. Saw-Cut Patching',
        body: 'Clean, narrow cracks can be sealed to lock moisture out before deterioration spreads. Where pavement has already spalled, cracked into alligator patterns, or formed potholes, full cut-and-patch repair replaces the failed section cleanly.',
      },
      {
        heading: 'Eliminating Trip and Vehicle Hazards',
        body: 'Flush asphalt and concrete patch work removes uneven drop-offs along sidewalks, dumpster pads, and drive aprons—protecting visitors, delivery trucks, and property liability.',
      },
    ],
    takeaway:
      'Routine inspection and targeted patching stop localized damage before it requires full-lot reconstruction.',
  },
  {
    id: 'parking-lot-layout-and-ada-safety',
    topic: 'Safety & Accessibility',
    readTime: '4 min read',
    title: 'Designing Safe Parking Lot Flow, Crosswalks, and Accessible Stalls',
    excerpt:
      'Clear markings do more than look sharp—they guide drivers, protect pedestrians, and keep accessible stalls and fire lanes clear.',
    image: IMAGES.adaParkingLot,
    imageAlt: 'Freshly striped commercial parking lot with white stalls and ADA accessible parking markings',
    sections: [
      {
        heading: 'Guiding Traffic Without Confusion',
        body: 'Crisp directional arrows, stop bars, and clearly marked entry and exit lanes reduce hesitation at busy commercial entrances. Drivers know where to turn, yield, and park without backing up onto adjacent streets.',
      },
      {
        heading: 'Protecting Pedestrian Paths',
        body: 'High-visibility crosswalk bars and yellow safety hatching mark where foot traffic crosses vehicle lanes—especially near storefront doors and concrete curb ramps.',
      },
      {
        heading: 'Clear ADA Stalls & Fire Lanes',
        body: 'Accessible parking spaces require proper stall dimensions, adjacent striped access aisles, and clear blue-and-white symbols, while fire lane curbs must remain cleanly marked and unobstructed for emergency access.',
      },
    ],
    takeaway:
      'Well-planned striping turns an open slab of asphalt into a safe, predictable, and welcoming entryway for every visitor.',
  },
];
