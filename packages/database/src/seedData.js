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
  emails: ['shrikannanindustries@gmail.com', 'info@kannanfurniture.com'],
  catalogue_name: 'www.kannanfurniture.com',
  catalogue_url: 'https://www.kannanfurniture.com',
  factory_hours: 'Monday – Saturday: 9:30 AM – 7:00 PM',
  google_maps_embed_url: 'https://www.google.com/maps?q=Ganapathy,+Coimbatore+641006&output=embed',
  google_maps_link: 'https://maps.google.com/?q=Ganapathy,+Coimbatore+641006',
  instagram_handle: 'shrikannanindustries',
  instagram_url: 'https://www.instagram.com/shrikannanindustries/?hl=en',
  facebook_name: 'Sk Furn',
  facebook_url: 'https://www.facebook.com/profile.php?id=61555847833347',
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
