import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiClient } from '@kannan/database';
import { BRAND_MODEL } from '../models/brandModel';
import { CONTACT_CATEGORIES } from '../models/catalogueModel';

const INITIAL_FORM = {
  name: '',
  contact: '',
  category: 'Office Furniture',
  materialNotes: '',
  message: '',
};

export function useContactViewModel() {
  const [searchParams] = useSearchParams();
  const [brand, setBrand] = useState({
    ...BRAND_MODEL,
    mapEmbedUrl: 'https://www.google.com/maps?q=Ganapathy,+Coimbatore+641006&output=embed',
    mapLink: 'https://maps.google.com/?q=Ganapathy,+Coimbatore+641006',
    instagramHandle: 'shrikannanindustries',
    facebookName: 'Sk Furn',
    whatsapp: '+91 97506 96000',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    let active = true;
    apiClient
      .getContact()
      .then((c) => {
        if (!active || !c) return;
        setBrand((prev) => ({
          ...prev,
          address: c.address || prev.address,
          phones: Array.isArray(c.phones) && c.phones.length ? c.phones : prev.phones,
          emails: Array.isArray(c.emails) && c.emails.length ? c.emails : prev.emails,
          websiteLabel: c.catalogue_name || prev.websiteLabel,
          website: c.catalogue_url || prev.website,
          hours: c.factory_hours || prev.hours,
          mapEmbedUrl: c.google_maps_embed_url || prev.mapEmbedUrl,
          mapLink: c.google_maps_link || prev.mapLink,
          instagramHandle: c.instagram_handle || prev.instagramHandle,
          instagram: c.instagram_url || prev.instagram,
          facebookName: c.facebook_name || prev.facebookName,
          facebook: c.facebook_url || prev.facebook,
          whatsapp: c.whatsapp || prev.whatsapp || '+91 97506 96000',
        }));
      })
      .catch(() => {
        // Fallback silently to static BRAND_MODEL
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category');
    const design = searchParams.get('design');
    if (cat || design) {
      setForm((prev) => ({
        ...prev,
        category: cat && CONTACT_CATEGORIES.includes(cat) ? cat : prev.category,
        materialNotes: design ? `Interested in: ${design}` : prev.materialNotes,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await apiClient.submitEnquiry(form);
      setSubmitted(true);
    } catch (err) {
      setError(err?.message || 'Could not submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppEnquiry = () => {
    const digits = String(brand.whatsapp || '+91 97506 96000').replace(/[^\d]/g, '');
    const lines = [
      'Hello Shri Kannan Industries,',
      'I would like to make a custom furniture enquiry:',
      form.name ? `Name: ${form.name}` : null,
      form.contact ? `Phone / Email: ${form.contact}` : null,
      form.category ? `Category: ${form.category}` : null,
      form.materialNotes ? `Preferred Material / Colour: ${form.materialNotes}` : null,
      form.message ? `Details: ${form.message}` : null,
    ].filter(Boolean);
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setForm(INITIAL_FORM);
  };

  return {
    brand,
    categories: CONTACT_CATEGORIES,
    form,
    submitted,
    submitting,
    error,
    handleChange,
    handleSubmit,
    handleWhatsAppEnquiry,
    resetForm,
  };
}
