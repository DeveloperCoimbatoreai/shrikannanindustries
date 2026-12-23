import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setForm(INITIAL_FORM);
  };

  return {
    brand: BRAND_MODEL,
    categories: CONTACT_CATEGORIES,
    form,
    submitted,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
