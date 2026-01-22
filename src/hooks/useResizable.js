import { useState, useRef, useEffect } from 'react';

export const useResizable = (initialWidth, storageKey) => {
  const [width, setWidth] = useState(() => {
    // Try to get from localStorage
    const stored = localStorage.getItem(storageKey);
    return stored ? parseInt(stored) : initialWidth;
  });

  const isResizing = useRef(false);
  const startX = useRef(0);
  const startWidth = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing.current) return;

      const diff = e.clientX - startX.current;
      const newWidth = startWidth.current + diff;

      // Set minimum width to prevent too small panels
      if (newWidth >= 250) {
        setWidth(newWidth);
        // Save to localStorage
        localStorage.setItem(storageKey, newWidth.toString());
      }
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      document.body.style.cursor = 'auto';
      document.body.style.userSelect = 'auto';
    };

    if (isResizing.current) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [storageKey]);

  const startResize = (e) => {
    isResizing.current = true;
    startX.current = e.clientX;
    startWidth.current = width;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  return { width, startResize };
};
