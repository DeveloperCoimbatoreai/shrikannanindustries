export const SEED_CATEGORIES = [
  { id: 1, name: 'Office Furniture', slug: 'office-furniture', sort_order: 0 },
  { id: 2, name: 'School & College', slug: 'school-college', sort_order: 1 },
  { id: 3, name: 'Chairs', slug: 'chairs', sort_order: 2 },
  { id: 4, name: 'Steel', slug: 'steel', sort_order: 3 },
];

export const SEED_COMMERCIAL_ITEMS = [
  { id: 1, category_id: 1, category_name: 'Office Furniture', header_text: 'Made to Order', show_category_text: false, show_header_text: false, title: 'Executive Workstation Desk', description: 'Neatly finished engineered wood desk with a matte laminate top and lockable side drawers.', image_url: '/images/office/1.jpg', sort_order: 0 },
  { id: 2, category_id: 1, category_name: 'Office Furniture', header_text: 'Custom Built', show_category_text: false, show_header_text: false, title: 'Reception & Front Desk', description: 'A welcoming reception counter built to match your lobby size and brand colours.', image_url: '/images/office/2.jpeg', sort_order: 1 },
  { id: 3, category_id: 1, category_name: 'Office Furniture', header_text: 'Popular', show_category_text: false, show_header_text: false, title: 'Executive Suite Table', description: 'Spacious executive table with tidy cable openings and a matching side storage unit.', image_url: '/images/office/3.jpg', sort_order: 2 },
  { id: 4, category_id: 1, category_name: 'Office Furniture', header_text: 'Factory Direct', show_category_text: false, show_header_text: false, title: 'Modular Workstation Bay', description: 'Space-smart team workstations with privacy partitions and dedicated CPU trays.', image_url: '/images/office/4.jpg', sort_order: 3 },
  { id: 5, category_id: 1, category_name: 'Office Furniture', header_text: 'Signature', show_category_text: false, show_header_text: false, title: 'Conference Boardroom Table', description: 'Large meeting table with clean joinery in a warm walnut and ivory finish.', image_url: '/images/office/6.jpg', sort_order: 4 },
  { id: 6, category_id: 2, category_name: 'School & College', header_text: 'Institutional', show_category_text: false, show_header_text: false, title: 'Computer Lab Workstation', description: 'Sturdy lab desks built with neat concealed channels for power and network cables.', image_url: '/images/school/1.jpg', sort_order: 5 },
  { id: 7, category_id: 2, category_name: 'School & College', header_text: 'Custom Layout', show_category_text: false, show_header_text: false, title: 'Library Reading & Storage', description: 'Long-lasting library bookshelves and reading tables finished in warm wood tones.', image_url: '/images/school/2.jpg', sort_order: 6 },
  { id: 8, category_id: 2, category_name: 'School & College', header_text: 'Bulk Orders', show_category_text: false, show_header_text: false, title: 'Study Carrel Row', description: 'Quiet individual study cubicles designed for colleges, libraries, and reading rooms.', image_url: '/images/school/3.jpg', sort_order: 7 },
  { id: 9, category_id: 3, category_name: 'Chairs', header_text: 'Ergonomic', show_category_text: false, show_header_text: false, title: 'High-Back Mesh Chair', description: 'Breathable mesh back with lumbar support, tilt control, and comfortable armrests.', image_url: '/images/school/5.jpg', sort_order: 8 },
  { id: 10, category_id: 3, category_name: 'Chairs', header_text: 'Institutional', show_category_text: false, show_header_text: false, title: 'Student Writing-Pad Chair', description: 'Compact lecture chair with a smooth folding writing pad for classrooms and halls.', image_url: '/images/school/6.jpg', sort_order: 9 },
  { id: 11, category_id: 3, category_name: 'Chairs', header_text: 'Popular', show_category_text: false, show_header_text: false, title: 'Cantilever Visitor Chair', description: 'Comfortable visitor seating for reception areas, cabins, and meeting rooms.', image_url: '/images/school/7.jpg', sort_order: 10 },
  { id: 12, category_id: 4, category_name: 'Steel', header_text: 'Factory Direct', show_category_text: false, show_header_text: false, title: 'Heavy-Duty Steel Wardrobe', description: 'Sturdy powder-coated steel wardrobe with adjustable shelves, hanging rail, and secure multi-point lock.', image_url: '/images/steel/wardrobe.jpg', sort_order: 11 },
  { id: 13, category_id: 4, category_name: 'Steel', header_text: 'Made to Order', show_category_text: false, show_header_text: false, title: 'Glass-Door Steel File Cabinet', description: 'Clean powder-coated steel office cabinet with clear glass upper doors and lockable lower file storage.', image_url: '/images/steel/cabinet.jpg', sort_order: 12 },
  { id: 14, category_id: 4, category_name: 'Steel', header_text: 'Bulk Orders', show_category_text: false, show_header_text: false, title: '6-Door Institutional Locker', description: 'Ventilated multi-compartment steel locker with individual cam locks, built for schools, offices, and gyms.', image_url: '/images/steel/locker.jpg', sort_order: 13 },
];

export const SEED_CONTACT_SETTINGS = {
  id: 1,
  address:
    '18/2, Bharathi Nagar, 4th Cross Extension, F.C.I. Road, Ganapathy, Coimbatore – 641006',
  phones: ['+91 97506 96000', '+91 97506 98000', '+91 97506 26000'],
  emails: ['shrikannanindustries@gmail.com', 'info@shrikannanindustries.com'],
  catalogue_name: 'www.shrikannanindustries.com',
  catalogue_url: 'https://shrikannanindustries.com',
  factory_hours: 'Monday – Saturday: 9:30 AM – 7:00 PM',
  google_maps_embed_url: 'https://www.google.com/maps?q=Ganapathy,+Coimbatore+641006&output=embed',
  google_maps_link: 'https://maps.google.com/?q=Ganapathy,+Coimbatore+641006',
  instagram_handle: 'shrikannanindustries',
  instagram_url: 'https://www.instagram.com/shrikannanindustries/?hl=en',
  facebook_name: 'Sk Furn',
  facebook_url: 'https://www.facebook.com/profile.php?id=61555847833347',
  whatsapp: '+91 97506 96000',
};

export const SEED_HOME_INTERIORS = [
  { id: 1, title: 'Living Room & Partition', category: 'Turnkey Interiors', image_url: '/images/interior/1.jpg', span: 'md:col-span-2 md:row-span-2', is_active: true, sort_order: 0 },
  { id: 2, title: 'Full-Height Display Shelving', category: 'Custom Storage', image_url: '/images/interior/2.jpg', span: 'md:col-span-1', is_active: true, sort_order: 1 },
  { id: 3, title: 'Modular Home Study', category: 'Home Study', image_url: '/images/interior/3.jpg', span: 'md:col-span-1', is_active: true, sort_order: 2 },
  { id: 4, title: 'Custom Front Counter', category: 'Custom Woodwork', image_url: '/images/interior/4.jpg', span: 'md:col-span-1', is_active: true, sort_order: 3 },
  { id: 5, title: 'Warm Teak Modular Kitchen', category: 'Modular Kitchens', image_url: '/images/interior/5.jpg', span: 'md:col-span-2', is_active: true, sort_order: 4 },
  { id: 6, title: 'Floor-to-Ceiling Wardrobe', category: 'Custom Wardrobes', image_url: '/images/home/1.jpg', span: 'md:col-span-1', is_active: true, sort_order: 5 },
  { id: 7, title: 'Dual-Tone Sliding Wardrobe', category: 'Custom Wardrobes', image_url: '/images/home/2.jpg', span: 'md:col-span-1', is_active: true, sort_order: 6 },
  { id: 8, title: 'Teak TV & Entertainment Unit', category: 'TV Units', image_url: '/images/home/3.jpg', span: 'md:col-span-1', is_active: true, sort_order: 7 },
  { id: 9, title: 'Crimson Gloss Modular Kitchen', category: 'Modular Kitchens', image_url: '/images/home/7.jpg', span: 'md:col-span-1', is_active: true, sort_order: 8 },
  { id: 10, title: 'Solid Wooden Cot', category: 'Wooden Beds / Cots', image_url: '/images/home/Cot.jpg', span: 'md:col-span-1', is_active: true, sort_order: 9 },
  { id: 11, title: 'Storage Platform Bed', category: 'Wooden Beds / Cots', image_url: '/images/home/cot_a.jpg', span: 'md:col-span-1', is_active: true, sort_order: 10 },
  { id: 12, title: 'Master Bedroom Interior', category: 'Turnkey Interiors', image_url: '/images/interior/6.jpeg', span: 'md:col-span-2', is_active: true, sort_order: 11 },
];

export const SEED_HERO_SLIDES = [
  {
    id: 1,
    image_url: '/images/hero/slide-1.jpg',
    alt_text: 'Custom L-shaped executive desk and chairs in a sunlit office',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/commercial',
    order: 0,
    is_active: true,
  },
  {
    id: 2,
    image_url: '/images/hero/slide-2.jpg',
    alt_text: 'Bright ivory modular office workstation with lockable storage',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/commercial',
    order: 1,
    is_active: true,
  },
  {
    id: 3,
    image_url: '/images/hero/slide-3.jpg',
    alt_text: 'Manager cabin table with side storage drawers and ergonomic seating',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/commercial',
    order: 2,
    is_active: true,
  },
  {
    id: 4,
    image_url: '/images/hero/slide-4.jpg',
    alt_text: 'Custom conference room table crafted in warm wood and matte white',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/commercial',
    order: 3,
    is_active: true,
  },
  {
    id: 5,
    image_url: '/images/hero/slide-5.jpg',
    alt_text: 'Floor-to-ceiling teak bedroom wardrobe with corner display shelves',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/home-interiors',
    order: 4,
    is_active: true,
  },
  {
    id: 6,
    image_url: '/images/hero/slide-6.jpg',
    alt_text: 'Complete bedroom wardrobe and TV unit interior with warm lighting',
    title: 'Creating\nStyle & Comfort.',
    description:
      'For over 25 years, we have been making custom wooden furniture and complete interiors across South India—built to your size, colour, and choice of materials.',
    cta_label: 'Explore Catalogue',
    cta_link: '/home-interiors',
    order: 5,
    is_active: true,
  },
];

export const SEED_WHY_CHOOSE_US = {
  eyebrow_text: 'Why Choose Us',
  heading: 'Factory-Direct Precision',
  description:
    'Skip the compromise of ready-made store furniture. We build every piece in our own workshop so it fits your room, matches your colours, and lasts for years.',
  cta_label: 'See How We Work',
  cta_link: '/about',
  background_image_url: '/images/factory-precision-bedroom.jpg',
  background_alt_text: 'Custom wooden wardrobe and TV unit bedroom interior',
};

export const SEED_PILLARS = [
  {
    id: 1,
    icon_name: 'compass',
    pillar_label: 'PILLAR 01',
    stat_value: '100%',
    title: 'Made to Your Choice',
    description:
      'Pick the exact size, laminate shade, wood grain, and fittings you like—nothing is forced from a fixed template.',
    order: 0,
    is_active: true,
  },
  {
    id: 2,
    icon_name: 'factory',
    pillar_label: 'PILLAR 02',
    stat_value: '25+',
    title: 'Years of Hands-On Experience',
    description:
      'Built directly inside our own factory without middlemen, giving you neat finishes and sturdy joinery you can rely on.',
    order: 1,
    is_active: true,
  },
  {
    id: 3,
    icon_name: 'shield',
    pillar_label: 'PILLAR 03',
    stat_value: 'Direct',
    title: 'Right Price, Right Quality',
    description:
      'Honest materials and fair factory-direct pricing—trusted by families, businesses, and schools for over two decades.',
    order: 2,
    is_active: true,
  },
  {
    id: 4,
    icon_name: 'truck',
    pillar_label: 'PILLAR 04',
    stat_value: 'On-Time',
    title: 'Clean Delivery & Setup',
    description:
      'Our own trained team delivers safely and installs every piece neatly at your home, office, or campus across South India.',
    order: 3,
    is_active: true,
  },
];

export const SEED_FOOTER_SETTINGS = {
  logo_url: '/images/logo.png',
  logo_alt_text: 'Shri Kannan Industries',
  brand_title: 'Shri Kannan Industries',
  brand_subtitle: '& K Associates Interior',
  summary_text:
    '25+ years of making custom wooden furniture and complete home & office interiors across South India.',
  tagline_text: 'Creating Style & Comfort.',
  explore_heading: 'Explore',
  explore_links: [
    { id: 1, label: 'Home', href: '/', order: 0, is_active: true, is_external: false },
    { id: 2, label: 'Home Interiors', href: '/home-interiors', order: 1, is_active: true, is_external: false },
    { id: 3, label: 'Commercial', href: '/commercial', order: 2, is_active: true, is_external: false },
    { id: 4, label: 'About', href: '/about', order: 3, is_active: true, is_external: false },
    { id: 5, label: 'Contact', href: '/contact', order: 4, is_active: true, is_external: false },
  ],
  contact_heading: 'Factory & Showroom',
  address:
    '18/2, Bharathi Nagar, 4th Cross Extension, F.C.I. Road, Ganapathy, Coimbatore – 641006',
  phones: [
    { id: 1, display: '+91 97506 96000', tel_href: 'tel:+919750696000', is_active: true },
    { id: 2, display: '+91 97506 98000', tel_href: 'tel:+919750698000', is_active: true },
    { id: 3, display: '+91 97506 26000', tel_href: 'tel:+919750626000', is_active: true },
  ],
  emails: [
    { id: 1, address: 'shrikannanindustries@gmail.com', is_active: true },
    { id: 2, address: 'info@shrikannanindustries.com', is_active: true },
  ],
  website_url: 'https://shrikannanindustries.com',
  website_label: 'www.shrikannanindustries.com',
  copyright_text: '© 2026 Shri Kannan Industries & K Associates Interior. All rights reserved.',
  bottom_quote: 'Right Price for Right Quality.',
};

export const SEED_ABOUT_SETTINGS = {
  hero_eyebrow: 'Our Experience • 25+ Years Strong',
  hero_title: 'Crafted in South India, Built for Generations.',
  hero_intro:
    'What started over 25 years ago as a dedicated wooden furniture workshop at Shri Kannan Industries has grown into a full furniture and interior studio—serving homes, offices, schools, and colleges across South India.',
  hero_bg_image_url: '/images/about-experience-bg.jpg',
  story_highlights: [
    '100% factory-made custom sizes',
    'Your choice of colours, laminates & raw materials',
    'Direct factory pricing & installation across South India',
  ],
  story_slides: [
    {
      id: 1,
      eyebrow: 'Two Units, One Promise',
      title: 'Shri Kannan Industries & K Associates Interior',
      body: 'For more than 25 years, we have built sturdy, factory-made wooden furniture and complete interiors for homes, offices, and educational campuses.',
      image_url: '/images/interior/2.jpg',
      alt_text: 'Custom shelving and woodwork by K Associates Interior',
      order: 0,
      is_active: true,
    },
    {
      id: 2,
      eyebrow: 'Workspaces That Work',
      title: 'Boardrooms & Everyday Workstations',
      body: 'From welcoming reception desks to 14-seater conference tables, we make practical office furniture with neat wire management and lasting comfort.',
      image_url: '/images/office/6.jpg',
      alt_text: 'Executive conference boardroom table',
      order: 1,
      is_active: true,
    },
    {
      id: 3,
      eyebrow: 'Heart of the Home',
      title: 'Warm Teak & Matte Modular Kitchens',
      body: 'Thoughtful storage, smooth soft-close fittings, and moisture-resistant boards tailored to your kitchen layout and daily cooking routine.',
      image_url: '/images/interior/5.jpg',
      alt_text: 'Modular kitchen interior finish',
      order: 2,
      is_active: true,
    },
    {
      id: 4,
      eyebrow: 'Smart Storage',
      title: 'Floor-to-Ceiling Custom Wardrobes',
      body: 'Use every corner wisely with sliding or hinged wardrobes finished in the exact laminate colours and wood tones you choose.',
      image_url: '/images/home/1.jpg',
      alt_text: 'Custom wooden wardrobe',
      order: 3,
      is_active: true,
    },
    {
      id: 5,
      eyebrow: 'Schools & Colleges',
      title: 'Dependable Campus Furniture',
      body: 'Trusted by institutions across South India for library shelves, study carrels, computer labs, and classroom seating built for daily student use.',
      image_url: '/images/school/2.jpg',
      alt_text: 'Institutional library shelving and desks',
      order: 4,
      is_active: true,
    },
    {
      id: 6,
      eyebrow: 'Complete Interiors',
      title: 'Luxury Is When It Seems Flawless',
      body: 'Our own team takes care of everything—from helping you pick materials and building in our factory to clean installation at your site.',
      image_url: '/images/interior/1.jpg',
      alt_text: 'Turnkey living room and partition interior',
      order: 5,
      is_active: true,
    },
  ],
  process_eyebrow: 'How We Work',
  process_title: 'From Your Idea to Final Setup',
  process_body:
    'Every order goes through four clear, careful steps inside our factory—so you get an exact fit, honest materials, and a smooth handover.',
  process_bg_image_url: '/images/factory-advantage-bg.jpg',
  process_steps: [
    {
      id: 1,
      title: 'Discussion & Material Selection',
      description:
        'Share your room measurements or ideas. Pick your preferred wood tones, matte laminates, boards, and fittings with our guidance.',
      order: 0,
      is_active: true,
    },
    {
      id: 2,
      title: 'Careful Factory Making',
      description:
        'We cut, laminate, edge-band, and assemble every piece right inside our own manufacturing unit.',
      order: 1,
      is_active: true,
    },
    {
      id: 3,
      title: 'Thorough Quality Check',
      description:
        'Before anything leaves the floor, we check every joint, hinge, drawer slide, and surface finish by hand.',
      order: 2,
      is_active: true,
    },
    {
      id: 4,
      title: 'Clean Delivery & Installation',
      description:
        'Our own trained team delivers on schedule and sets everything up neatly so your space is ready to use right away.',
      order: 3,
      is_active: true,
    },
  ],
  principles_eyebrow: 'What We Stand By',
  principles_title: 'Our Core Values',
  cta_label: 'Visit Our Factory',
  cta_link: '/contact',
  core_values: [
    {
      id: 1,
      title: 'Honesty in Materials',
      body: 'We never cut corners on boards, wood quality, or hardware. You always know exactly what goes into your furniture.',
      image_url: '/images/principles/01-materials.jpg',
      order: 0,
      is_active: true,
    },
    {
      id: 2,
      title: 'Made to Fit Your Space',
      body: 'No one-size-fits-all shortcuts. Every desk, wardrobe, kitchen, and classroom bench is built around your room.',
      image_url: '/images/principles/02-craftsmanship.jpg',
      order: 1,
      is_active: true,
    },
    {
      id: 3,
      title: 'Right Price for Right Quality',
      body: 'Because we manufacture directly, you pay for good materials and skilled hands—not showroom markups.',
      image_url: '/images/principles/03-value.jpg',
      order: 2,
      is_active: true,
    },
    {
      id: 4,
      title: 'Built to Last',
      body: 'Over 25 years of hands-on woodworking means clean joints, solid balance, and furniture that holds up year after year.',
      image_url: '/images/principles/04-precision.jpg',
      order: 3,
      is_active: true,
    },
    {
      id: 5,
      title: 'On-Time Delivery & Setup',
      body: 'From our South India factory floor to your home or campus, our own team handles transport and clean installation.',
      image_url: '/images/principles/05-delivery.jpg',
      order: 4,
      is_active: true,
    },
    {
      id: 6,
      title: 'Long-Term Relationships',
      body: 'We are proud to work again and again with families, architects, businesses, and schools across South India.',
      image_url: '/images/principles/06-partnerships.jpg',
      order: 5,
      is_active: true,
    },
  ],
};

export const SEED_HOME_INTERIOR_CATEGORIES = [
  { id: 1, name: 'Modular Kitchens', slug: 'modular-kitchens', sort_order: 0 },
  { id: 2, name: 'Wardrobes', slug: 'wardrobes', sort_order: 1 },
  { id: 3, name: 'Pooja Room', slug: 'pooja-room', sort_order: 2 },
  { id: 4, name: 'TV & Entertainment Units', slug: 'tv-entertainment-units', sort_order: 3 },
  { id: 5, name: 'Wooden Beds & Cots', slug: 'wooden-beds-cots', sort_order: 4 },
  { id: 6, name: 'Turnkey Interiors', slug: 'turnkey-interiors', sort_order: 5 },
];

export const SEED_HOME_COLLECTIONS = [
  {
    id: 1,
    title: 'Office Furniture',
    subtitle: 'Executive Desks, Reception Counters & Workstations',
    image_url: '/images/office/6.jpg',
    to: '/commercial?tab=Office%20Furniture',
    span: 'md:col-span-7',
    height: 'h-[340px] md:h-[440px]',
    sort_order: 0,
  },
  {
    id: 2,
    title: 'Home Furniture & Interiors',
    subtitle: 'Modular Kitchens, Wardrobes, Cots & Full Homes',
    image_url: '/images/interior/1.jpg',
    to: '/home-interiors',
    span: 'md:col-span-5',
    height: 'h-[340px] md:h-[440px]',
    sort_order: 1,
  },
  {
    id: 3,
    title: 'School & College Furniture',
    subtitle: 'Lab Benches, Classroom Desks & Library Shelving',
    image_url: '/images/school/2.jpg',
    to: '/commercial?tab=School%20%26%20College',
    span: 'md:col-span-5',
    height: 'h-[300px] md:h-[380px]',
    sort_order: 2,
  },
  {
    id: 4,
    title: 'Ergonomic Chairs',
    subtitle: 'Executive, Mesh, Visitor & Student Seating',
    image_url: '/images/school/5.jpg',
    to: '/commercial?tab=Chairs',
    span: 'md:col-span-7',
    height: 'h-[300px] md:h-[380px]',
    sort_order: 3,
  },
];
