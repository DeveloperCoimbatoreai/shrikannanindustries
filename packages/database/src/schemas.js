import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, 'Category name is required').max(60),
  sort_order: z.number().int().min(0).optional(),
});

export const IMAGE_PLACEMENTS = ['cover', 'contain', 'top', 'center', 'bottom'];

export const commercialItemSchema = z.object({
  category_id: z.number().int().positive().nullable().optional(),
  category_name: z.string().trim().optional().default(''),
  header_text: z.string().trim().max(40).optional().default(''),
  show_category_text: z.boolean().optional().default(false),
  show_header_text: z.boolean().optional().default(false),
  title: z.string().trim().max(120).optional().default(''),
  description: z.string().trim().max(500).optional().default(''),
  image_url: z.string().trim().optional().default(''),
  image_placement: z.enum(IMAGE_PLACEMENTS).optional().default('cover'),
  is_active: z.boolean().optional().default(true),
  sort_order: z.number().int().min(0).optional(),
});

export const homeInteriorSchema = z.object({
  category: z.string().trim().optional().default(''),
  header_text: z.string().trim().max(40).optional().default(''),
  show_category_text: z.boolean().optional().default(false),
  show_header_text: z.boolean().optional().default(false),
  title: z.string().trim().max(120).optional().default(''),
  description: z.string().trim().max(500).optional().default(''),
  image_url: z.string().trim().optional().default(''),
  image_placement: z.enum(IMAGE_PLACEMENTS).optional().default('cover'),
  span: z.string().trim().optional().default('md:col-span-1'),
  is_active: z.boolean().optional().default(true),
  sort_order: z.number().int().min(0).optional(),
});

export const contactSettingsSchema = z.object({
  address: z.string().trim().min(5, 'Address is required'),
  phones: z.array(z.string().trim().min(5, 'Enter a valid phone number')).min(1, 'Add at least one phone number'),
  emails: z.array(z.string().trim().email('Enter a valid email')).min(1, 'Add at least one email address'),
  catalogue_name: z.string().trim().min(2, 'Catalogue name is required'),
  catalogue_url: z.string().trim().url('Enter a valid catalogue URL'),
  factory_hours: z.string().trim().min(3, 'Factory hours are required'),
  google_maps_embed_url: z.string().trim().url('Enter a valid Google Maps embed URL'),
  google_maps_link: z.string().trim().optional().default(''),
  instagram_handle: z.string().trim().optional().default('shrikannanindustries'),
  instagram_url: z.string().trim().optional().default(''),
  facebook_name: z.string().trim().optional().default('Sk Furn'),
  facebook_url: z.string().trim().optional().default(''),
  whatsapp: z.string().trim().optional().default('+91 97506 96000'),
});

export const heroSlideSchema = z.object({
  image_url: z.string().trim().optional().default(''),
  alt_text: z.string().trim().optional().default(''),
  title: z.string().trim().max(120).optional().default(''),
  description: z.string().trim().max(320).optional().default(''),
  cta_label: z.string().trim().max(40).optional().default(''),
  cta_link: z.string().trim().optional().default(''),
  order: z.number().int().min(0).optional(),
  is_active: z.boolean().optional().default(true),
});

export const whyChooseUsSectionSchema = z.object({
  eyebrow_text: z.string().trim().optional().default(''),
  heading: z.string().trim().optional().default(''),
  description: z.string().trim().optional().default(''),
  cta_label: z.string().trim().optional().default(''),
  cta_link: z.string().trim().optional().default(''),
  background_image_url: z.string().trim().optional().default(''),
  background_alt_text: z.string().trim().optional().default(''),
  show_wardrobe_configurator: z.boolean().optional().default(true),
});

export const pillarSchema = z.object({
  icon_name: z.string().trim().optional().default('compass'),
  pillar_label: z.string().trim().optional().default(''),
  stat_value: z.string().trim().optional().default(''),
  title: z.string().trim().optional().default(''),
  description: z.string().trim().max(260).optional().default(''),
  order: z.number().int().min(0).optional(),
  is_active: z.boolean().optional().default(true),
});

export const footerSettingsSchema = z.object({
  logo_url: z.string().trim().optional().default('/images/logo.png'),
  logo_alt_text: z.string().trim().optional().default('Shri Kannan Industries'),
  brand_title: z.string().trim().optional().default('Shri Kannan Industries'),
  brand_subtitle: z.string().trim().optional().default('& K Associates Interior'),
  summary_text: z.string().trim().optional().default(''),
  tagline_text: z.string().trim().optional().default(''),
  explore_heading: z.string().trim().optional().default('Explore'),
  explore_links: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        label: z.string().trim(),
        href: z.string().trim(),
        order: z.number().int().min(0).optional().default(0),
        is_active: z.boolean().optional().default(true),
        is_external: z.boolean().optional().default(false),
      }),
    )
    .optional()
    .default([]),
  contact_heading: z.string().trim().optional().default('Factory & Showroom'),
  address: z.string().trim().optional().default(''),
  phones: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        display: z.string().trim(),
        tel_href: z.string().trim().optional().default(''),
        is_active: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
  emails: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        address: z.string().trim(),
        is_active: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
  website_url: z.string().trim().optional().default(''),
  website_label: z.string().trim().optional().default(''),
  copyright_text: z.string().trim().optional().default(''),
  bottom_quote: z.string().trim().optional().default(''),
});

export const aboutSettingsSchema = z.object({
  hero_eyebrow: z.string().trim().optional().default(''),
  hero_title: z.string().trim().optional().default(''),
  hero_intro: z.string().trim().optional().default(''),
  hero_bg_image_url: z.string().trim().optional().default('/images/about-experience-bg.jpg'),
  story_highlights: z.array(z.string().trim()).optional().default([]),
  story_slides: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        eyebrow: z.string().trim().optional().default(''),
        title: z.string().trim().optional().default(''),
        body: z.string().trim().optional().default(''),
        image_url: z.string().trim().optional().default(''),
        alt_text: z.string().trim().optional().default(''),
        order: z.number().int().min(0).optional().default(0),
        is_active: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
  process_eyebrow: z.string().trim().optional().default(''),
  process_title: z.string().trim().optional().default(''),
  process_body: z.string().trim().optional().default(''),
  process_bg_image_url: z.string().trim().optional().default('/images/factory-advantage-bg.jpg'),
  process_steps: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        title: z.string().trim().optional().default(''),
        description: z.string().trim().optional().default(''),
        order: z.number().int().min(0).optional().default(0),
        is_active: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
  principles_eyebrow: z.string().trim().optional().default(''),
  principles_title: z.string().trim().optional().default(''),
  cta_label: z.string().trim().optional().default('Visit Our Factory'),
  cta_link: z.string().trim().optional().default('/contact'),
  core_values: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]),
        title: z.string().trim().optional().default(''),
        body: z.string().trim().optional().default(''),
        image_url: z.string().trim().optional().default(''),
        order: z.number().int().min(0).optional().default(0),
        is_active: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
});
