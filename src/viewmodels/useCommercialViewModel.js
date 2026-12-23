import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { COMMERCIAL_CATEGORIES, COMMERCIAL_ITEMS } from '../models/catalogueModel';

export function useCommercialViewModel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    COMMERCIAL_CATEGORIES.includes(initialTab) ? initialTab : 'All',
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && COMMERCIAL_CATEGORIES.includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const selectTab = (cat) => {
    setActiveTab(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: cat });
    }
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

  const filteredItems =
    activeTab === 'All'
      ? COMMERCIAL_ITEMS
      : COMMERCIAL_ITEMS.filter((item) => item.category === activeTab);

  return {
    categories: COMMERCIAL_CATEGORIES,
    activeTab,
    selectTab,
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
