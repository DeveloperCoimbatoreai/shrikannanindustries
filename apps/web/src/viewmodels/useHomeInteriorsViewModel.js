import { useState, useEffect, useRef, useMemo } from 'react';
import { apiClient, resolveImageUrl } from '@kannan/database';
import { HOME_INTERIOR_GALLERY } from '../models/catalogueModel';

const DEFAULT_CATEGORIES = [
  'All',
  'Modular Kitchens',
  'Wardrobes',
  'Pooja Room',
  'TV & Entertainment Units',
  'Wooden Beds & Cots',
  'Turnkey Interiors',
];

export function useHomeInteriorsViewModel() {
  const [allGallery, setAllGallery] = useState(HOME_INTERIOR_GALLERY);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let active = true;
    Promise.all([
      apiClient.getHomeInteriors(),
      apiClient.getHomeInteriorCategories(),
    ])
      .then(([items, cats]) => {
        if (!active) return;
        if (Array.isArray(cats) && cats.length) {
          setCategories(['All', ...cats.map((c) => c.name)]);
        }
        if (Array.isArray(items)) {
          setAllGallery(
            items
              .filter((it) => it.is_active !== false)
              .map((it) => ({
                id: String(it.id),
                title: it.title || '',
                description: it.description || '',
                category: it.category || '',
                headerText: it.header_text || '',
                showCategoryText: Boolean(it.show_category_text),
                showHeaderText: Boolean(it.show_header_text),
                image: resolveImageUrl(it.image_url),
                imagePlacement: it.image_placement || 'cover',
                span: it.span || 'md:col-span-1',
              })),
          );
        }
      })
      .catch(() => {
        // Fallback silently to local seed gallery when API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const gallery = useMemo(() => {
    if (activeCategory === 'All') return allGallery;
    return allGallery.filter((it) => it.category === activeCategory);
  }, [allGallery, activeCategory]);

  const openLightbox = (item) => {
    setLightboxItem(item);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const closeLightbox = () => {
    setLightboxItem(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleZoomIn = () =>
    setZoom((z) => Math.min(3, Number((z + 0.4).toFixed(2))));

  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.4).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const onPointerMove = (e) => {
    if (!isDragging || zoom <= 1) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const onPointerUp = () => setIsDragging(false);

  return {
    categories,
    activeCategory,
    setActiveCategory,
    gallery,
    lightboxItem,
    openLightbox,
    closeLightbox,
    zoom,
    pan,
    isDragging,
    handleZoomIn,
    handleZoomOut,
    handleReset,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  };
}
