import { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiClient, resolveImageUrl } from '@kannan/database';
import { COMMERCIAL_CATEGORIES, COMMERCIAL_ITEMS } from '../models/catalogueModel';

export function useCommercialViewModel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState(COMMERCIAL_CATEGORIES);
  const [items, setItems] = useState(
    COMMERCIAL_ITEMS.map((it, idx) => ({
      ...it,
      numericId: idx + 1,
      createdAt: 0,
    })),
  );
  const initialTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(initialTab || 'All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let active = true;
    Promise.all([apiClient.getCategories(), apiClient.getCommercialItems()])
      .then(([cats, prodItems]) => {
        if (!active) return;
        if (Array.isArray(cats) && cats.length > 0) {
          setCategories(['All', ...cats.map((c) => c.name)]);
        }
        if (Array.isArray(prodItems) && prodItems.length > 0) {
          setItems(
            prodItems
              .filter((it) => it.is_active !== false)
              .map((it, idx) => ({
                id: String(it.id),
                numericId: Number(it.id) || idx + 1,
                createdAt: it.created_at ? Date.parse(it.created_at) || 0 : 0,
                title: it.title || '',
                category: it.category_name || '',
                showCategoryText: Boolean(it.show_category_text),
                showHeaderText: Boolean(it.show_header_text),
                description: it.description || '',
                image: resolveImageUrl(it.image_url),
                imagePlacement: it.image_placement || 'cover',
                tag: it.header_text || '',
              })),
          );
        }
      })
      .catch(() => {
        // Fallback silently to local seed catalogue when API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && categories.includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams, categories]);

  const selectTab = (cat) => {
    setActiveTab(cat);
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ tab: cat });
  };

  const openViewer = (item) => {
    setSelectedProduct(item);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const closeViewer = () => {
    setSelectedProduct(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleZoomIn = () => setZoom((z) => Math.min(3, Number((z + 0.4).toFixed(2))));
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

  const filteredItems = useMemo(() => {
    const base =
      activeTab === 'All' ? items : items.filter((item) => item.category === activeTab);
    return [...base].sort((a, b) => {
      const timeDiff = (a.createdAt || 0) - (b.createdAt || 0);
      const cmp = timeDiff !== 0 ? timeDiff : (a.numericId || 0) - (b.numericId || 0);
      return sortOrder === 'newest' ? -cmp : cmp;
    });
  }, [items, activeTab, sortOrder]);

  return {
    categories,
    activeTab,
    selectTab,
    sortOrder,
    setSortOrder,
    filteredItems,
    selectedProduct,
    openViewer,
    closeViewer,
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
