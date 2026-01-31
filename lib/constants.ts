import type { 
  Service, 
  Location, 
  Testimonial, 
  Client, 
  TechPartner, 
  ProcessStep, 
  Guarantee, 
  FAQ,
  Industry,
  Stat
} from '@/types'

// Company Info
export const COMPANY = {
  name: 'Plansrow',
  tagline: 'Laser-Accurate As-Builts',
  description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services for the AEC industry.',
  phone: '(877) 812-2117',
  phoneRaw: '+18778122117',
  email: 'info@plansrow.com',
  address: 'Fresno, CA',
  foundedYear: 2009,
} as const

// Navigation
export const NAV_SERVICES = [
  { name: '3D Laser Scanning', href: '/services/3d-laser-scanning', description: 'Survey-grade LiDAR capture with 2-4mm accuracy' },
  { name: 'BIM Modeling', href: '/services/bim-modeling', description: 'LOD 200-400 Revit models from point clouds' },
  { name: 'As-Built Documentation', href: '/services/as-built-documentation', description: 'Precision 2D CAD drawings and floor plans' },
  { name: 'Drafting Support', href: '/services/drafting-support', description: '24-hour CAD & Revit production support' },
]

export const NAV_LOCATIONS = [
  { name: 'Los Angeles, CA', href: '/locations/los-angeles' },
  { name: 'San Francisco, CA', href: '/locations/san-francisco' },
  { name: 'San Diego, CA', href: '/locations/san-diego' },
  { name: 'Austin, TX', href: '/locations/austin' },
  { name: 'Seattle, WA', href: '/locations/seattle' },
  { name: 'Fresno, CA', href: '/locations/fresno' },
  { name: 'Baltimore, MD', href: '/locations/baltimore' },
]

export const NAV_MAIN = [
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

// Stats
export const STATS: Stat[] = [
  { value: '30+', label: 'Team Members', description: 'Dedicated professionals across the US' },
  { value: '40+', label: 'Happy Clients', description: 'Architects, engineers & contractors' },
  { value: '3M+', label: 'Sq Ft Scanned', description: 'Commercial & industrial facilities' },
  { value: '15+', label: 'Years Experience', description: 'In reality capture & BIM' },
]

// Services
export const SERVICES: Service[] = [
  {
    id: '3d-laser-scanning',
    slug: '3d-laser-scanning',
    title: '3D Laser Scanning Services',
    shortTitle: '3D Laser Scanning',
    description: 'Survey-grade LiDAR scanning capturing millions of precise measurements with 2-4mm accuracy. Create accurate point clouds of existing conditions for renovation, documentation, and BIM projects.',
    icon: 'Scan',
    features: [
      'Survey-grade Leica RTC360 scanners',
      '2-4mm measurement accuracy',
      'Point cloud delivery in E57, RCP, PTS formats',
      '360° panoramic photography included',
      'Registered and cleaned data delivery',
      'Same-day scan processing available',
    ],
    benefits: [
      'Eliminate field revisits and save time',
      'Reduce construction change orders',
      'Enable accurate clash detection',
      'Support remote collaboration',
    ],
    deliverables: [
      'Registered point cloud files (E57, RCP, PTS)',
      '360° HDR panoramic images',
      'Scan location documentation',
      'Quality assurance report',
    ],
    faqs: [
      {
        question: 'How long does a typical 3D scanning project take?',
        answer: 'Most commercial buildings can be scanned in 1-2 days depending on size and complexity. We can scan approximately 20,000-50,000 sq ft per day with our Leica RTC360 scanners.',
      },
      {
        question: 'What accuracy can I expect from laser scanning?',
        answer: 'Our Leica RTC360 scanners achieve 2-4mm accuracy at typical scanning distances. This precision is sufficient for architectural, MEP, and structural documentation.',
      },
    ],
  },
  {
    id: 'bim-modeling',
    slug: 'bim-modeling',
    title: 'BIM Modeling Services',
    shortTitle: 'BIM Modeling',
    description: 'Transform point cloud data into intelligent Revit BIM models at LOD 200-400. Our expert modelers create accurate digital twins for design coordination, clash detection, and facility management.',
    icon: 'Building2',
    features: [
      'LOD 200-400 Revit modeling',
      'Architectural, structural & MEP systems',
      'Clash detection ready models',
      'Navisworks coordination files',
      'IFC export for interoperability',
      'Custom family creation',
    ],
    benefits: [
      'Accelerate design development',
      'Improve coordination between trades',
      'Reduce RFIs and change orders',
      'Enable prefabrication workflows',
    ],
    deliverables: [
      'Native Revit (.rvt) model files',
      'IFC export files',
      'Navisworks (.nwc) files',
      'Model element schedule',
      'LOD documentation',
    ],
    faqs: [
      {
        question: 'What LOD level should I request?',
        answer: 'LOD 200 is suitable for space planning and basic coordination. LOD 300 includes accurate geometry for design development. LOD 400 adds fabrication-level detail. We recommend discussing your specific project needs.',
      },
      {
        question: 'How long does BIM modeling take?',
        answer: 'Typical turnaround is 2-4 weeks depending on building size and LOD requirements. Rush delivery is available for time-sensitive projects.',
      },
    ],
  },
  {
    id: 'as-built-documentation',
    slug: 'as-built-documentation',
    title: 'As-Built Documentation Services',
    shortTitle: 'As-Built Documentation',
    description: 'Precision 2D CAD drawings created from 3D scan data. Floor plans, elevations, sections, and details delivered in AutoCAD format with guaranteed accuracy.',
    icon: 'FileText',
    features: [
      'Floor plans and site plans',
      'Building elevations',
      'Building sections',
      'Reflected ceiling plans',
      'MEP isometric drawings',
      'Detail drawings',
    ],
    benefits: [
      'Accurate baseline for renovations',
      'Support permit applications',
      'Enable accurate quantity takeoffs',
      'Reduce field measurement time',
    ],
    deliverables: [
      'AutoCAD (.dwg) files',
      'PDF drawing sets',
      'Layer standards documentation',
      'Scale and annotation standards',
    ],
    faqs: [
      {
        question: 'What drawing formats do you deliver?',
        answer: 'We deliver AutoCAD .dwg files as standard. We can also provide PDF exports, and adapt to your firm\'s layer and annotation standards.',
      },
      {
        question: 'Can you match our CAD standards?',
        answer: 'Yes, we can work with your existing CAD standards, layer naming conventions, and title blocks. Just provide your standards documentation.',
      },
    ],
  },
  {
    id: 'drafting-support',
    slug: 'drafting-support',
    title: 'Drafting Support Services',
    shortTitle: 'Drafting Support',
    description: 'Scale your drafting and BIM capacity instantly with zero overhead. Our production team delivers CAD and Revit work on your deadlines, using your standards.',
    icon: 'PenTool',
    features: [
      'AutoCAD drafting support',
      'Revit modeling support',
      'Construction document sets',
      'Detail library development',
      'Standards compliance',
      '24-hour turnaround available',
    ],
    benefits: [
      'Scale capacity without hiring',
      'Meet tight deadlines',
      'Maintain consistent quality',
      'Reduce overhead costs',
    ],
    deliverables: [
      'Drafted drawings per your specs',
      'Revit families and models',
      'Redline incorporation',
      'Quality checked files',
    ],
    faqs: [
      {
        question: 'How quickly can you turn around drafting work?',
        answer: 'Standard turnaround is 5-7 business days. Rush delivery within 24-48 hours is available for urgent projects at additional cost.',
      },
      {
        question: 'Do you work in our templates?',
        answer: 'Yes, we work in your templates, using your standards, title blocks, and layer conventions. We integrate seamlessly with your existing workflows.',
      },
    ],
  },
]

// Locations
export const LOCATIONS: Location[] = [
  {
    id: 'los-angeles',
    slug: 'los-angeles',
    name: 'Los Angeles',
    city: 'Los Angeles',
    state: 'California',
    stateCode: 'CA',
    description: '3D laser scanning and BIM services serving the greater Los Angeles metropolitan area including Orange County, Inland Empire, and Ventura County.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 34.0522, longitude: -118.2437 },
    serviceAreas: ['Downtown LA', 'Hollywood', 'Santa Monica', 'Pasadena', 'Long Beach', 'Irvine', 'Anaheim', 'Riverside'],
  },
  {
    id: 'san-francisco',
    slug: 'san-francisco',
    name: 'San Francisco',
    city: 'San Francisco',
    state: 'California',
    stateCode: 'CA',
    description: '3D laser scanning and BIM services serving the San Francisco Bay Area including Oakland, San Jose, and the Peninsula.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 37.7749, longitude: -122.4194 },
    serviceAreas: ['San Francisco', 'Oakland', 'San Jose', 'Palo Alto', 'Berkeley', 'Fremont', 'Sunnyvale', 'Santa Clara'],
  },
  {
    id: 'san-diego',
    slug: 'san-diego',
    name: 'San Diego',
    city: 'San Diego',
    state: 'California',
    stateCode: 'CA',
    description: '3D laser scanning and BIM services serving San Diego County and surrounding areas.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 32.7157, longitude: -117.1611 },
    serviceAreas: ['Downtown San Diego', 'La Jolla', 'Carlsbad', 'Escondido', 'Chula Vista', 'Oceanside', 'El Cajon'],
  },
  {
    id: 'austin',
    slug: 'austin',
    name: 'Austin',
    city: 'Austin',
    state: 'Texas',
    stateCode: 'TX',
    description: '3D laser scanning and BIM services serving Austin, San Antonio, and Central Texas.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 30.2672, longitude: -97.7431 },
    serviceAreas: ['Austin', 'San Antonio', 'Round Rock', 'Cedar Park', 'Georgetown', 'San Marcos', 'New Braunfels'],
  },
  {
    id: 'seattle',
    slug: 'seattle',
    name: 'Seattle',
    city: 'Seattle',
    state: 'Washington',
    stateCode: 'WA',
    description: '3D laser scanning and BIM services serving the Seattle metropolitan area and Pacific Northwest.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 47.6062, longitude: -122.3321 },
    serviceAreas: ['Seattle', 'Bellevue', 'Tacoma', 'Everett', 'Redmond', 'Kirkland', 'Renton'],
  },
  {
    id: 'fresno',
    slug: 'fresno',
    name: 'Fresno',
    city: 'Fresno',
    state: 'California',
    stateCode: 'CA',
    description: '3D laser scanning and BIM services serving California\'s Central Valley region.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 36.7378, longitude: -119.7871 },
    serviceAreas: ['Fresno', 'Clovis', 'Visalia', 'Bakersfield', 'Modesto', 'Stockton', 'Merced'],
  },
  {
    id: 'baltimore',
    slug: 'baltimore',
    name: 'Baltimore',
    city: 'Baltimore',
    state: 'Maryland',
    stateCode: 'MD',
    description: '3D laser scanning and BIM services serving Baltimore, Washington DC, and the Mid-Atlantic region.',
    phone: '(877) 812-2117',
    coordinates: { latitude: 39.2904, longitude: -76.6122 },
    serviceAreas: ['Baltimore', 'Washington DC', 'Annapolis', 'Columbia', 'Towson', 'Bethesda', 'Silver Spring'],
  },
]

// Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Jose Lemus',
    role: 'Principal',
    company: 'LandDesign',
    quote: 'Extremely responsive, easy to work with, timely with deliverables, and the quality of the work was excellent. Plansrow has become our trusted partner for all scanning projects.',
    image: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/66fd8d31484955c3efd5d548_Jose%20Lemus.avif',
  },
  {
    id: '2',
    name: 'Nathan Jefferson',
    role: 'Director of Sales',
    company: '4-Creeks',
    quote: 'Plansrow has become our go-to team when deadlines get tight. Their scans and BIM models are accurate, clean, and always delivered on time. We can count on them.',
    image: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/66fd8d2f49a8f2da115470e0_1654885252650.avif',
  },
  {
    id: '3',
    name: 'Michael Torres',
    role: 'Project Manager',
    company: 'KB Home',
    quote: 'The accuracy and speed of Plansrow\'s scanning services have significantly reduced our project timelines. Their team understands construction workflows.',
    image: '/images/testimonials/michael-torres.jpg',
  },
  {
    id: '4',
    name: 'Sarah Chen',
    role: 'Senior Architect',
    company: 'Latitude 33',
    quote: 'Working with Plansrow transformed how we approach renovation projects. Their BIM models are detailed, accurate, and save us countless hours of field verification.',
    image: '/images/testimonials/sarah-chen.jpg',
  },
]

// Clients
export const CLIENTS: Client[] = [
  { id: '1', name: 'KB Home', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/674d403b90442973266a7612_kb%20home.webp' },
  { id: '2', name: 'US Navy', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/674d40585b60d4588645c013_6729d24ca5013191f20493f8_US%20Navy.webp' },
  { id: '3', name: 'Lennar', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/673182f3472820398a2c5f00_Lennar%20logo.webp' },
  { id: '4', name: '4-Creeks', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/693c741e6d9aa4fc5cb59f8c_4-creeks-logo.webp' },
  { id: '5', name: 'Latitude 33', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/693b28ece7af7c4f86910409_client-logos-latitude-33.webp' },
  { id: '6', name: 'LandDesign', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/66fd8c1b02d2ab46e60a8be9_landdesign-logo.webp' },
  { id: '7', name: 'Omninet', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/693b26a4f8b5965f7daf4baf_omninet.webp' },
  { id: '8', name: 'La Habra', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/693b276a1c613846be1fcd3b_client-logos-la-habra.webp' },
]

// Technology Partners
export const TECH_PARTNERS: TechPartner[] = [
  { id: '1', name: 'Leica', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/6785f4109cdc2c947e9a8729_674d3d3d9044297326680ef6_leica.webp' },
  { id: '2', name: 'Matterport', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/6785f4107ab65c7e4db9ea1e_674d3d5f6f746876817e1ab1_Matterport.webp' },
  { id: '3', name: 'Autodesk', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/6785f411b89c3c7a7c2403cd_674d3d9e83a4e5905c219107_autodesk.webp' },
  { id: '4', name: 'Google', logo: 'https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/6785f4110b42845df04129ed_674d3db7edace8e0626d48aa_google.webp' },
]

// Process Steps
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Discuss your project requirements, timeline, and deliverables. Receive a custom quote within 24 hours.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Scanning',
    description: 'Our certified technicians deploy survey-grade Leica scanners to capture your space with 2-4mm accuracy.',
    icon: 'Scan',
  },
  {
    step: '03',
    title: 'Processing',
    description: 'Point cloud data is registered, cleaned, and transformed into your requested deliverables by expert modelers.',
    icon: 'Settings',
  },
  {
    step: '04',
    title: 'Delivery',
    description: 'Receive quality-checked files with full documentation. We provide ongoing support for any questions.',
    icon: 'Package',
  },
]

// Guarantees
export const GUARANTEES: Guarantee[] = [
  {
    title: 'Quote in 24 Hours',
    description: 'Get your custom quote within one business day',
    icon: 'Clock',
  },
  {
    title: '2-Day Deployment',
    description: 'We can be on-site anywhere in the US in 48 hours',
    icon: 'Zap',
  },
  {
    title: 'Accuracy Guaranteed',
    description: '2-4mm precision or we rescan at no cost',
    icon: 'Shield',
  },
  {
    title: '15+ Years Experience',
    description: 'Trusted by 40+ clients nationwide',
    icon: 'Award',
  },
]

// Industries
export const INDUSTRIES: Industry[] = [
  { id: '1', name: 'Commercial Real Estate', slug: 'commercial', icon: 'Building', description: 'Office buildings, retail centers, and mixed-use developments' },
  { id: '2', name: 'Healthcare', slug: 'healthcare', icon: 'Heart', description: 'Hospitals, clinics, and medical facilities' },
  { id: '3', name: 'Education', slug: 'education', icon: 'GraduationCap', description: 'Schools, universities, and campus facilities' },
  { id: '4', name: 'Retail', slug: 'retail', icon: 'ShoppingBag', description: 'Stores, malls, and restaurant spaces' },
  { id: '5', name: 'Industrial', slug: 'industrial', icon: 'Factory', description: 'Manufacturing plants and warehouses' },
  { id: '6', name: 'Hospitality', slug: 'hospitality', icon: 'Hotel', description: 'Hotels, resorts, and entertainment venues' },
  { id: '7', name: 'Government', slug: 'government', icon: 'Landmark', description: 'Federal, state, and municipal buildings' },
  { id: '8', name: 'Residential', slug: 'residential', icon: 'Home', description: 'Multi-family and custom home projects' },
  { id: '9', name: 'Water & Sewer', slug: 'water-sewer', icon: 'Droplets', description: 'Treatment plants and infrastructure' },
  { id: '10', name: 'Civil & Infrastructure', slug: 'civil', icon: 'Route', description: 'Roads, bridges, and public works' },
  { id: '11', name: 'Power & Energy', slug: 'power', icon: 'Zap', description: 'Power plants and transmission facilities' },
  { id: '12', name: 'Oil & Gas', slug: 'oil-gas', icon: 'Flame', description: 'Refineries and processing facilities' },
]

// Homepage FAQs
export const HOMEPAGE_FAQS: FAQ[] = [
  {
    question: 'What is 3D laser scanning and how does it work?',
    answer: 'Laser scanning uses LiDAR technology to capture millions of precise 3D measurements (point clouds) of existing structures. Our Leica RTC360 scanners emit laser pulses that bounce off surfaces, creating accurate digital representations with 2-4mm precision. This data can then be converted into BIM models, CAD drawings, or used directly for design and analysis.',
  },
  {
    question: 'How long does a typical scanning project take?',
    answer: 'Most commercial buildings can be scanned in 1-2 days depending on size and complexity. We offer 2-day deployment nationwide and can deliver standard deliverables within 1-2 weeks. Rush delivery is available for time-sensitive projects.',
  },
  {
    question: 'What deliverables will I receive?',
    answer: 'Standard deliverables include Point Cloud files (E57, RCP, PTS), 2D CAD drawings (floor plans, elevations, sections), 3D Revit/BIM models (LOD 200-400), and 360° virtual tours. We customize deliverables based on your specific project needs.',
  },
  {
    question: 'How much does 3D laser scanning cost?',
    answer: 'Pricing varies based on project size, complexity, and required deliverables. Small retail spaces typically start around $2,000-5,000, while larger commercial projects range from $10,000-50,000+. We provide free custom quotes within 24 hours.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We provide nationwide coverage with local teams in California (Los Angeles, San Francisco, San Diego, Fresno), Texas (Austin), Maryland (Baltimore), and Washington (Seattle). We can deploy anywhere in the US within 2 days.',
  },
  {
    question: 'What industries do you work with?',
    answer: 'We serve 14+ industries including commercial real estate, healthcare, education, retail, industrial facilities, hospitality, government, and residential. Our team has 15+ years of experience across diverse project types from historic renovations to new construction.',
  },
]
