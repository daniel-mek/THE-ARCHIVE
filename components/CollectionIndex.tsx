'use client';

import { useRef, type ReactNode } from 'react';

/** Native disclosure sections remain usable before JavaScript loads. */
export default function CollectionIndex({ children }: { children: ReactNode }) {
  const collection = useRef<HTMLDivElement>(null);
  function setAll(open: boolean) {
    collection.current?.querySelectorAll('details').forEach(section => { section.open = open; });
  }
  return <>
    <div className="overview-index-label">
      <span>COLLECTION INDEX <span className="index-count">/ 07</span></span>
      <div className="overview-actions" role="group" aria-label="Portfolio section controls">
        <button onClick={() => setAll(true)}>Expand all <span aria-hidden="true">+</span></button>
        <button onClick={() => setAll(false)}>Collapse all <span aria-hidden="true">−</span></button>
      </div>
    </div>
    <div ref={collection}>{children}</div>
  </>;
}
