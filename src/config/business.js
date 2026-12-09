// All demo content for the Harbourside Paws site.
// Edit this file to re-skin the demo for a new lead: business details,
// products, services, reviews, FAQs, policies and SEO all live here.

import { animalImages } from './images'

export const business = {
  name: 'Harbourside Paws & Co.',
  shortName: 'Harbourside Paws',
  tagline: 'Your Inner West pet pantry, groomer & daycare',
  description:
    'Locally owned pet shop in Balmain, NSW. Premium dog, cat, bird, fish and small-animal supplies, cat grooming, self-serve dog wash, daycare and boarding. Click & Collect or same-day local delivery.',
  suburb: 'Balmain',
  state: 'NSW',
  postcode: '2041',
  country: 'AU',
  serviceRadius: 'Inner West & Lower North Shore (8 km radius)',
  isHomeBased: false,
  abn: 'ABN: XX XXX XXX XXX',
  foundedYear: 2014,
  priceRange: '$$',
  url: 'https://harboursidepaws.com.au',
  email: 'hello@harboursidepaws.com.au',
  phone: '(02) 9555 0142',
  phoneIntl: '+61295550142',
  whatsapp: '61412345678',
  sms: '+61412345678',
  rating: { value: 4.9, count: 312 },
}

export const defaultTheme = {
  primary: '#1F3B33',
  primaryDark: '#142822',
  primarySoft: '#E6EEEA',
  accent: '#B4532A',
  accentSoft: '#F6E7DC',
  highlight: '#F2B544',
  surface: '#FAF7F2',
  ink: '#1C1917',
  muted: '#57534E',
  border: '#E7E2D9',
  fontHeading: "'Fraunces', Georgia, 'Times New Roman', serif",
  fontBody: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
}

// Lists every optional section. Keys are used by the storefront to
// show/hide sections; labels/descriptions are used by the demo panel.
export const addonCatalog = [
  { key: 'welcomeOffer', label: 'Welcome offer badge', group: 'Homepage', desc: 'Promo badge in the hero plus a code strip.' },
  { key: 'whyShopLocal', label: 'Why shop local pillars', group: 'Homepage', desc: 'Four trust pillars under the hero.' },
  { key: 'featuredCategories', label: 'Featured categories', group: 'Homepage', desc: 'Shop-by-pet grid linking to filtered products.' },
  { key: 'brandsStrip', label: 'Brands strip (home)', group: 'Homepage', desc: 'Logo-style brand row on the homepage.' },
  { key: 'googleReviews', label: 'Google reviews', group: 'Trust & social', desc: 'Rating summary and review carousel.' },
  { key: 'instagramFeed', label: 'Instagram feed', group: 'Trust & social', desc: 'Faux Instagram grid with captions and likes.' },
  { key: 'faq', label: 'FAQ accordion', group: 'Trust & social', desc: 'Six local, service and stocking questions.' },
  { key: 'deliveryBanner', label: 'Local delivery banner', group: 'Site-wide', desc: 'Same-day delivery strip above products.' },
  { key: 'catGrooming', label: 'Cat grooming', group: 'Services', desc: 'Grooming tiers with pricing and inclusions.' },
  { key: 'selfServeDogWash', label: 'Self-serve dog wash', group: 'Services', desc: 'Wash steps, pricing and what is included.' },
  { key: 'daycareBoarding', label: 'Daycare & boarding', group: 'Services', desc: 'Rates, entry requirements and meet-and-greet form.' },
  { key: 'specialistCorner', label: 'Specialist shop corner', group: 'Services', desc: 'Aquarium, bird and reptile guides with live stock.' },
  { key: 'teamHighlights', label: 'Team highlights', group: 'About', desc: 'Team cards on the About page.' },
  { key: 'giftVouchers', label: 'Gift vouchers', group: 'About', desc: 'Voucher builder with a live preview card.' },
  { key: 'multiLocation', label: 'Multi-location switcher', group: 'Site-wide', desc: 'Shows Rozelle location and location tabs.' },
  { key: 'floatingActionBar', label: 'Floating call / chat bar', group: 'Site-wide', desc: 'Fixed call, WhatsApp and SMS shortcuts.' },
]

export const defaultAddons = Object.fromEntries(addonCatalog.map((a) => [a.key, true]))

export const hero = {
  eyebrow: 'Locally owned in Balmain since 2014',
  headline: 'Everything your pet needs, a short walk from the harbour.',
  subhead:
    'Premium food, toys and specialist supplies, plus cat grooming, a self-serve dog wash and daycare. Reserve online, collect in 2 hours.',
  primaryCta: 'Check Stock / Click & Collect',
  secondaryCta: 'Book a Service',
}

export const welcomeOffer = {
  badge: 'First Groom 20% Off',
  detail: 'New clients · cat grooms & first daycare day',
  code: 'WELCOMEPAWS',
}

export const delivery = {
  sameDayCutoff: '2pm',
  freeOver: 79,
  flatFee: 9.95,
  radius: '8 km',
  clickCollectReady: '2 hours',
}

export const locations = [
  {
    id: 'balmain',
    name: 'Balmain Flagship',
    street: '318 Darling Street',
    suburb: 'Balmain',
    state: 'NSW',
    postcode: '2041',
    phone: '(02) 9555 0142',
    phoneIntl: '+61295550142',
    geo: { lat: -33.8586, lng: 151.1797 },
    services: ['Retail', 'Cat Grooming', 'Self-Serve Dog Wash', 'Click & Collect'],
    hours: [
      { day: 'Monday', open: '08:00', close: '18:00' },
      { day: 'Tuesday', open: '08:00', close: '18:00' },
      { day: 'Wednesday', open: '08:00', close: '18:00' },
      { day: 'Thursday', open: '08:00', close: '19:30' },
      { day: 'Friday', open: '08:00', close: '18:00' },
      { day: 'Saturday', open: '08:00', close: '17:00' },
      { day: 'Sunday', open: '09:00', close: '16:00' },
    ],
  },
  {
    id: 'rozelle',
    name: 'Rozelle Daycare & Boarding',
    street: '27 Lilyfield Road',
    suburb: 'Rozelle',
    state: 'NSW',
    postcode: '2039',
    phone: '(02) 9555 0187',
    phoneIntl: '+61295550187',
    geo: { lat: -33.8637, lng: 151.1714 },
    services: ['Daycare', 'Overnight Boarding', 'Click & Collect'],
    hours: [
      { day: 'Monday', open: '07:00', close: '18:30' },
      { day: 'Tuesday', open: '07:00', close: '18:30' },
      { day: 'Wednesday', open: '07:00', close: '18:30' },
      { day: 'Thursday', open: '07:00', close: '18:30' },
      { day: 'Friday', open: '07:00', close: '18:30' },
      { day: 'Saturday', open: '08:00', close: '14:00' },
      { day: 'Sunday', open: '08:00', close: '12:00' },
    ],
  },
]

export const social = {
  instagram: 'https://instagram.com/harboursidepaws',
  instagramHandle: '@harboursidepaws',
  facebook: 'https://facebook.com/harboursidepaws',
}

export const pillars = [
  {
    icon: 'HeartHandshake',
    title: 'Real advice, not algorithms',
    text: "Our team are pet owners and trained nutrition advisors. Ask us anything, we'll steer you right.",
  },
  {
    icon: 'Truck',
    title: 'Same-day local delivery',
    text: 'Order before 2pm for delivery across the Inner West. Free over $79.',
  },
  {
    icon: 'Leaf',
    title: 'Curated, honest ranges',
    text: 'Australian-made and grain-free options, vetted for ingredient quality.',
  },
  {
    icon: 'Store',
    title: 'Your money stays local',
    text: 'Family owned since 2014. We sponsor Balmain rescue groups every month.',
  },
]

export const categories = [
  { id: 'Dog', label: 'Dog', icon: 'Dog', image: animalImages.dogGolden, blurb: 'Food, chews, leads & beds', count: 640 },
  { id: 'Cat', label: 'Cat', icon: 'Cat', image: animalImages.catBowtie, blurb: 'Raw, dry, litter & scratchers', count: 410 },
  { id: 'Bird', label: 'Bird', icon: 'Bird', image: animalImages.birdLovebird, blurb: 'Seed, pellets & cage care', count: 150 },
  { id: 'Fish', label: 'Fish', icon: 'Fish', image: animalImages.fishGoldfish, blurb: 'Aquariums, water care & food', count: 280 },
  { id: 'Small Animals', label: 'Small Animals', icon: 'Rabbit', image: animalImages.smallBunny, blurb: 'Hay, hutches & bedding', count: 120 },
]

export const products = [
  { id: 'p1', name: 'Black Hawk Grain Free Lamb (Adult Dog) 7kg', brand: 'Black Hawk', category: 'Dog', price: 104.99, stock: 'in', icon: 'Dog' },
  { id: 'p2', name: 'Ziwi Peak Air-Dried Beef Dog Food 1kg', brand: 'Ziwi Peak', category: 'Dog', price: 84.99, stock: 'low', icon: 'Dog' },
  { id: 'p3', name: 'KONG Classic Chew Toy, Large', brand: 'Kong', category: 'Dog', price: 26.99, stock: 'cc', icon: 'Bone' },
  { id: 'p4', name: 'Ivory Coat Grain Free Ocean Fish 13kg', brand: 'Ivory Coat', category: 'Dog', price: 139.99, stock: 'in', icon: 'Dog' },
  { id: 'p5', name: 'Rogz Utility Lead, Medium (Forest)', brand: 'Rogz', category: 'Dog', price: 32.95, stock: 'cc', icon: 'PawPrint' },
  { id: 'p6', name: 'Ziwi Peak Wet Mackerel & Lamb (Cat) 185g', brand: 'Ziwi Peak', category: 'Cat', price: 7.49, stock: 'in', icon: 'Cat' },
  { id: 'p7', name: 'Black Hawk Grain Free Chicken (Adult Cat) 2.5kg', brand: 'Black Hawk', category: 'Cat', price: 54.99, stock: 'low', icon: 'Cat' },
  { id: 'p8', name: 'Trouble & Trix Natural Pellet Litter 15L', brand: 'Trouble & Trix', category: 'Cat', price: 21.99, stock: 'in', icon: 'Cat' },
  { id: 'p9', name: 'Kazoo Cat Scratcher Tower, Linen', brand: 'Kazoo', category: 'Cat', price: 69.99, stock: 'cc', icon: 'Cat' },
  { id: 'p10', name: 'Vetafarm Origins Parrot Pellets 2kg', brand: 'Vetafarm', category: 'Bird', price: 46.95, stock: 'in', icon: 'Bird' },
  { id: 'p11', name: 'Vetafarm Nutriblend Pellets (Small Birds) 1.25kg', brand: 'Vetafarm', category: 'Bird', price: 29.95, stock: 'low', icon: 'Bird' },
  { id: 'p12', name: 'API Stress Coat Water Conditioner 237ml', brand: 'API Aquarium', category: 'Fish', price: 19.99, stock: 'in', icon: 'Fish' },
  { id: 'p13', name: 'API Freshwater Master Test Kit', brand: 'API Aquarium', category: 'Fish', price: 64.99, stock: 'cc', icon: 'Droplets' },
  { id: 'p14', name: 'Aqua One AquaStart 380 Aquarium Kit', brand: 'Aqua One', category: 'Fish', price: 189, stock: 'low', icon: 'Fish' },
  { id: 'p15', name: 'Oxbow Western Timothy Hay 1.13kg', brand: 'Oxbow', category: 'Small Animals', price: 27.99, stock: 'in', icon: 'Rabbit' },
  { id: 'p16', name: 'Oxbow Essentials Adult Rabbit Food 2.25kg', brand: 'Oxbow', category: 'Small Animals', price: 38.99, stock: 'cc', icon: 'Rabbit' },
]

export const brands = [
  { name: 'Black Hawk', group: 'Nutrition', tags: ['Dog', 'Cat'], note: 'Australian-made, grain-free & holistic.' },
  { name: 'Ziwi Peak', group: 'Nutrition', tags: ['Dog', 'Cat'], note: 'Air-dried NZ grass-fed meats.' },
  { name: 'Ivory Coat', group: 'Nutrition', tags: ['Dog', 'Cat'], note: 'Aussie-owned, no artificial nasties.' },
  { name: 'Oxbow', group: 'Nutrition', tags: ['Small Animals'], note: 'Vet-trusted hay & pellets.' },
  { name: 'Vetafarm', group: 'Nutrition', tags: ['Bird'], note: 'Avian vet-formulated, made in NSW.' },
  { name: 'Kong', group: 'Accessories', tags: ['Dog', 'Cat'], note: 'Near-indestructible enrichment toys.' },
  { name: 'Rogz', group: 'Accessories', tags: ['Dog'], note: 'Leads, collars & harnesses built tough.' },
  { name: 'Kazoo', group: 'Accessories', tags: ['Dog', 'Cat'], note: 'Melbourne-designed beds & toys.' },
  { name: 'Trouble & Trix', group: 'Accessories', tags: ['Cat'], note: 'Natural, low-dust cat litters.' },
  { name: 'API Aquarium', group: 'Specialist', tags: ['Fish'], note: 'Water care & test kits.' },
  { name: 'Aqua One', group: 'Specialist', tags: ['Fish'], note: 'Tanks, filters & heaters.' },
  { name: 'Exo Terra', group: 'Specialist', tags: ['Reptile'], note: 'Terrariums, UVB & heating.' },
]

export const reviews = [
  {
    name: 'Sophie L.',
    suburb: 'Balmain',
    when: '2 weeks ago',
    text: "Mochi has been groomed here three times now and comes home calm and fluffy every time. The lion cut was perfect for summer. Can't recommend the team enough.",
  },
  {
    name: "James O'Connell",
    suburb: 'Rozelle',
    when: '1 month ago',
    text: 'Reserved a bag of Ziwi Peak online at 10am and it was waiting at the counter by lunch. Way easier than waiting on a courier.',
  },
  {
    name: 'Priya N.',
    suburb: 'Birchgrove',
    when: '3 weeks ago',
    text: 'The self-serve dog wash is a lifesaver for our muddy kelpie after Callan Park. Warm water, good shampoo, and no mess at home.',
  },
  {
    name: 'Tom & Hannah W.',
    suburb: 'Leichhardt',
    when: '2 months ago',
    text: 'Our pup does two days a week at daycare in Rozelle. The team send photos and he sleeps all evening. Meet-and-greet was really thorough.',
  },
  {
    name: 'Mei Chen',
    suburb: 'Annandale',
    when: '1 week ago',
    text: 'Finally a local shop that knows fish! They tested my water for free and sorted my cloudy tank in one visit.',
  },
  {
    name: 'Daniel R.',
    suburb: 'Drummoyne',
    when: '5 days ago',
    text: 'Friendly staff who actually know nutrition. Helped switch our senior cat to a food that agrees with her. Prices on par with the big chains.',
  },
]

export const instagram = [
  { caption: 'Saturday wash queue is all wagging tails', likes: 214, icon: 'ShowerHead', tone: 'primary', image: animalImages.dogGolden },
  { caption: 'New Ziwi Peak flavours just landed', likes: 167, icon: 'Sparkles', tone: 'accent', image: animalImages.catNeva },
  { caption: 'Lion cut of the week: Mr Biscuits', likes: 402, icon: 'Scissors', tone: 'highlight', image: animalImages.catSurprised },
  { caption: 'Daycare crew nap time at Rozelle', likes: 289, icon: 'Dog', tone: 'soft', image: animalImages.guineaPigs },
  { caption: 'Planted tank workshop this Thursday', likes: 133, icon: 'Fish', tone: 'primary', image: animalImages.fishAngelfish },
  { caption: 'Adoption day with Inner West Rescue', likes: 518, icon: 'HeartHandshake', tone: 'accent', image: animalImages.petsFriends },
  { caption: 'Budgie enrichment ideas under $15', likes: 98, icon: 'Bird', tone: 'highlight', image: animalImages.birdsCaique },
  { caption: 'Bunny hay haul: Oxbow restock', likes: 121, icon: 'Rabbit', tone: 'soft', image: animalImages.smallLopRabbit },
]

export const faqs = [
  {
    q: 'How does Click & Collect work?',
    a: "Reserve any in-stock item online or by phone. We'll text you when it's packed (usually within 2 hours) and hold it at the counter for 3 days. Pay on pickup.",
  },
  {
    q: 'Do you deliver?',
    a: 'Yes. Same-day delivery across the Inner West for orders placed before 2pm. Free over $79, otherwise $9.95 flat.',
  },
  {
    q: "Can you order in a food you don't stock?",
    a: "Absolutely. Most special orders arrive within 3 to 5 business days, and we'll keep a regular order aside for you each month.",
  },
  {
    q: 'What vaccinations does daycare need?',
    a: 'C5 (including kennel cough) current within 12 months, flea, tick and worming up to date, and desexing for dogs over 6 months. Full checklist on our Services page.',
  },
  {
    q: 'Do I need to book the self-serve dog wash?',
    a: 'No booking needed. Just walk in during opening hours. Each wash includes shampoo, conditioner, towels and a blow-dryer.',
  },
  {
    q: 'Do you price match?',
    a: 'We match advertised prices from Australian pet retailers on identical in-stock items. Just show us the listing in store.',
  },
]

export const catGrooming = {
  note: 'Fear-free handling, low-noise dryers and no sedation. Cats are groomed one at a time in a quiet room.',
  tiers: [
    {
      name: 'Short Hair',
      price: 85,
      duration: '60 min',
      inclusions: ['Bath & blow-dry', 'Nail trim', 'Ear clean', 'Brush-out & de-shed'],
    },
    {
      name: 'Long Hair',
      price: 110,
      duration: '90 min',
      inclusions: ['Everything in Short Hair', 'Sanitary trim', 'Paw pad tidy', 'Coat conditioning'],
      popular: true,
    },
    {
      name: 'De-matting',
      price: 125,
      duration: '90–120 min',
      inclusions: ['Gentle mat removal', 'Skin check & report', 'Bath & blow-dry', 'Nail trim'],
    },
    {
      name: 'Lion Cut',
      price: 135,
      duration: '120 min',
      inclusions: ['Full body clip', 'Mane, boots & tail pom', 'Bath & blow-dry', 'Nail trim & ear clean'],
    },
  ],
}

export const dogWash = {
  price: 20,
  duration: '30 minutes',
  included: [
    'Raised walk-in tub',
    'Oatmeal & hypoallergenic shampoo',
    'Conditioner',
    'Fresh towels & apron',
    'Professional blow-dryer',
    'Ear wipes & treats',
  ],
  steps: [
    { icon: 'Store', title: 'Walk in', text: 'No booking needed. Grab a token at the counter.' },
    { icon: 'Bath', title: 'Lift & lather', text: 'Ramp into a waist-height tub, warm water, choice of shampoos.' },
    { icon: 'Wind', title: 'Rinse & dry', text: 'Towels and a pro blow-dryer included.' },
    { icon: 'Sparkles', title: 'Leave the mess', text: 'We clean the tub. You leave with a fresh pup.' },
  ],
}

export const daycare = {
  location: 'rozelle',
  rates: [
    { name: 'Half Day', price: 38, detail: 'Up to 5 hours, drop-off by 1pm' },
    { name: 'Full Day', price: 55, detail: '7am–6:30pm, includes rest time', popular: true },
    { name: 'Overnight Boarding', price: 75, detail: 'Per night, includes daycare & evening walk' },
  ],
  rules: [
    'C5 vaccination (incl. kennel cough) within the last 12 months',
    'Flea, tick & intestinal worming treatment up to date',
    'Desexed if over 6 months of age',
    'Microchipped & NSW Pet Registry registered',
    'Free 30-minute Meet-and-Greet & temperament check before first stay',
  ],
}

export const specialist = {
  corners: [
    {
      id: 'aquarium',
      label: 'Aquarium',
      icon: 'Fish',
      guide: [
        "Cycle new tanks for 4–6 weeks before adding fish. We'll test your water for free.",
        'Change 20–25% of water weekly using a dechlorinator like API Stress Coat.',
        "Feed only what's eaten in 2 minutes; overfeeding is the #1 cause of cloudy water.",
      ],
      stock: [
        { item: 'Neon Tetras (live)', status: 'in', qty: 40, updated: 'Today 9:10am' },
        { item: 'API Freshwater Master Test Kit', status: 'low', qty: 3, updated: 'Today 9:10am' },
        { item: 'Aqua One AquaStart 380 Kit', status: 'low', qty: 2, updated: 'Yesterday' },
        { item: 'Live Java Fern & Anubias', status: 'in', qty: 18, updated: 'Today 9:10am' },
      ],
    },
    {
      id: 'bird',
      label: 'Bird',
      icon: 'Bird',
      guide: [
        "Pellets should make up 60–80% of a parrot's diet; seed alone lacks vitamins.",
        'Rotate toys weekly to keep budgies and cockatiels mentally engaged.',
        'Avoid non-stick cookware fumes, which are toxic to birds.',
      ],
      stock: [
        { item: 'Vetafarm Origins Parrot Pellets 2kg', status: 'in', qty: 14, updated: 'Today 9:10am' },
        { item: 'Natural Perch Variety Pack', status: 'cc', qty: 6, updated: 'Today 9:10am' },
        { item: 'Cuttlebone (large)', status: 'in', qty: 30, updated: 'Yesterday' },
        { item: 'Flight Cage 90cm', status: 'low', qty: 1, updated: 'Yesterday' },
      ],
    },
    {
      id: 'reptile',
      label: 'Reptile',
      icon: 'Turtle',
      guide: [
        'Bearded dragons need a 10–12% UVB tube replaced every 12 months.',
        'Keep a warm basking end (38–42°C) and a cool end for thermoregulation.',
        'A valid NSW reptile keeper licence is required for most species.',
      ],
      stock: [
        { item: 'Exo Terra Glass Terrarium 60×45×45', status: 'low', qty: 2, updated: 'Today 9:10am' },
        { item: 'Exo Terra Reptile UVB 150 (T8)', status: 'in', qty: 9, updated: 'Today 9:10am' },
        { item: 'Live Crickets (tub)', status: 'cc', qty: 12, updated: 'Today 9:10am' },
        { item: 'Calcium + D3 Supplement', status: 'in', qty: 15, updated: 'Yesterday' },
      ],
    },
  ],
}

export const about = {
  image: animalImages.petsDuo,
  story: [
    'Harbourside Paws & Co. started in 2014 when Ellie and Marcus Tran turned a tiny Darling Street corner shop into the pet pantry they wished Balmain had: honest food advice, a proper fish wall and staff who know every regular by name (and treat preference).',
    "A decade on, we've added fear-free cat grooming, a self-serve dog wash and a daycare in Rozelle, but the idea is the same. Shop local, get real advice, and leave with a happier pet.",
  ],
  stats: [
    { value: '10+', label: 'years in Balmain' },
    { value: '4.9★', label: 'Google rating' },
    { value: '3,200+', label: 'local pets on file' },
  ],
  team: [
    { name: 'Ellie Tran', role: 'Co-owner · Nutrition Advisor', bio: 'Cert. IV Companion Animal Services. Ask her about raw feeding.', icon: 'Leaf' },
    { name: 'Marcus Tran', role: 'Co-owner · Aquarium Specialist', bio: 'Keeps 9 tanks at home. Free water testing is his idea.', icon: 'Fish' },
    { name: 'Aisha Rahman', role: 'Lead Cat Groomer', bio: 'Fear Free Certified. 8 years grooming nervous kitties.', icon: 'Scissors' },
    { name: 'Jordan Blake', role: 'Daycare Manager', bio: 'Canine first-aid trained. Runs our Rozelle pack.', icon: 'Dog' },
  ],
}

export const vouchers = {
  amounts: [25, 50, 100],
  validity: 'Valid 3 years · redeemable in-store & online across all locations',
}

export const seo = {
  titleSuffix: 'Harbourside Paws & Co. | Pet Shop Balmain NSW',
  description:
    "Balmain's local pet shop for premium dog & cat food, cat grooming, self-serve dog wash, daycare & boarding. Click & Collect in 2 hours, same-day Inner West delivery.",
  robots: 'noindex, nofollow',
  pageTitles: {
    home: 'Pet Supplies, Grooming & Daycare',
    products: 'Shop Pet Supplies',
    brands: 'Brands We Stock',
    services: 'Cat Grooming, Dog Wash & Daycare',
    about: 'Our Story & Gift Vouchers',
    visit: 'Visit Us & Opening Hours',
  },
}

export const privacyPolicy = [
  'We collect your name, phone, email and pet details only to process reservations, bookings and enquiries.',
  'We never sell or share your information with third parties for marketing.',
  'Booking records are stored securely in Australia and retained for 7 years as required for business records.',
  'You can request access to or deletion of your data at any time by emailing us.',
  'This site uses no third-party tracking scripts or advertising cookies.',
]

// The full site config consumed by the storefront.
export const siteConfig = {
  business,
  theme: defaultTheme,
  addons: defaultAddons,
  hero,
  welcomeOffer,
  delivery,
  locations,
  social,
  pillars,
  categories,
  products,
  brands,
  reviews,
  instagram,
  faqs,
  catGrooming,
  dogWash,
  daycare,
  specialist,
  about,
  vouchers,
  seo,
  privacyPolicy,
}
