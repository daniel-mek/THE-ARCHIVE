'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const locations: Record<string, string> = {
  atrium: 'Atrium', workbench: 'The workbench', jobscout: 'ApplyOS',
  systems: 'THIS IS MUSIC', safety: 'SafetyLocator',
};

export function MuseumWelcome({ onEnter }: { onEnter: () => void }) {
  return <section className="museum-welcome" aria-labelledby="welcome-title">
    <p className="eyebrow">DANIEL MEKHAIL / INTERACTIVE PORTFOLIO</p>
    <h1 id="welcome-title">The Archive<span>.</span></h1>
    <p>Explore Daniel’s work through an interactive museum, or browse the portfolio directly.</p>
    <div className="welcome-choices">
      <button className="primary" onClick={onEnter}>Explore the museum <span aria-hidden="true">→</span></button>
      <Link href="/overview">Browse portfolio <span aria-hidden="true">↗</span></Link>
    </div>
    <p className="welcome-instructions">Choose a labeled object to move. Drag to look around.</p>
  </section>;
}

export function MuseumWayfinding({ room, guide, onNavigate, onDismiss }: {
  room: string; guide: boolean; onNavigate: (room: string) => void; onDismiss: () => void;
}) {
  const heading = useRef<HTMLParagraphElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [room]);
  return <div className="museum-wayfinding">
    <p ref={heading} tabIndex={-1} className="museum-location" aria-label={`Current location: ${locations[room] || room}`}>
      <span>Atrium</span>{room !== 'atrium' && <><span aria-hidden="true">/</span><strong>{locations[room] || room}</strong></>}
    </p>
    {room !== 'atrium' ? <>
      <button className="museum-back" onClick={() => onNavigate('atrium')}>← Back to atrium</button>
      <p className="museum-room-hint">{room === 'workbench' ? 'Choose a labeled object to explore its project.' : 'Select the screen or project card to read the study.'}</p>
    </> : guide ? <div className="museum-first-step">
      <button className="museum-start" onClick={() => onNavigate('workbench')}><span>Not sure where to begin?</span><strong>Start here: explore the workbench <span aria-hidden="true">→</span></strong></button>
      <button className="museum-dismiss" onClick={onDismiss} aria-label="Dismiss workbench guidance">×</button>
    </div> : <p className="museum-room-hint">Choose a project doorway or explore the workbench.</p>}
  </div>;
}
