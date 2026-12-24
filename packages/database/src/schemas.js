import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, 'Category name is required').max(60),
  sort_order: z.number().int().min(0).optional(),
});

export const commercialItemSchema = z.object({
  category_id: z.number().int().positive().nullable().optional(),
  category_name: z.string().trim().min(1, 'Category is required'),
  header_text: z.string().trim().min(1, 'Image header / badge text is required').max(40),
  title: z.string().trim().min(2, 'Image title is required').max(120),
  description: z.string().trim().min(4, 'Image description is required').max(500),
  image_url: z.string().trim().min(1, 'Image is required'),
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
});
