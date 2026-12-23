import { useState, useRef } from 'react';
import { HOME_INTERIOR_GALLERY } from '../models/catalogueModel';

export function useHomeInteriorsViewModel() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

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
    gallery: HOME_INTERIOR_GALLERY,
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
