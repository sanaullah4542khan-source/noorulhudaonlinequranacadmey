import React, { useEffect, useRef, useState } from 'react';

// Renders children only when the placeholder is near the viewport, so
// below-fold section chunks (and their images) download as the visitor
// scrolls instead of all at once on first open.
export const LazyOnVisible: React.FC<{ children: React.ReactNode; minHeight?: number }> = ({ children, minHeight = 320 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    if (!('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setShow(true); io.disconnect(); }
    }, { rootMargin: '700px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);
  return <div ref={ref} style={show ? undefined : { minHeight }}>{show ? children : null}</div>;
};
