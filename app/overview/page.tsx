import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import CapstoneExhibit from '../../components/CapstoneExhibit';
import SafetyExhibit from '../../components/SafetyExhibit';
import ProjectUI from '../../components/ProjectUI';
import { project } from '../../lib/content';
import './overview.css';

export const metadata: Metadata = {
  title: 'Portfolio overview — Daniel Mekhail / The Archive',
  description: 'Explore Daniel Mekhail’s project studies, background, and résumé information in one expandable portfolio overview.',
};

function CollectionSection({ number, title, subtitle, children, tone, open = false }: {
  number: string; title: string; subtitle: string; children: ReactNode; tone?: string; open?: boolean;
}) {
  return <details className={`overview-section ${tone || ''}`} open={open}>
    <summary>
      <span className="overview-number" aria-hidden="true">{number}</span>
      <span className="overview-label"><strong>{title}</strong><span>{subtitle}</span></span>
      <span className="overview-toggle" aria-hidden="true"><span className="when-closed">Read</span><span className="when-open">Close</span><span className="overview-plus">+</span></span>
    </summary>
    <div className="overview-content panel-body">{children}</div>
  </details>;
}

export default function OverviewPage() {
  return <div className="portfolio-overview">
    <a className="skip" href="#collection">Skip to portfolio sections</a>
    <header className="overview-header">
      <Link className="brand" href="/">THE ARCHIVE<span>Daniel Mekhail / Selected work</span></Link>
      <Link className="overview-back" href="/">Return to museum <span aria-hidden="true">↗</span></Link>
    </header>
    <main className="overview-main">
      <section className="overview-hero" aria-labelledby="overview-title">
        <p className="eyebrow"><span className="status-dot"/> THE COLLECTION / AT A GLANCE</p>
        <h1 id="overview-title">A closer look.<br/><em>At your own pace.</em></h1>
        <p className="overview-description">The work and the person behind it, all in one place. Open any section to explore the details.</p>
        <div className="overview-caption"><span>Daniel Mekhail</span><span>Software · Systems · Curiosity</span></div>
        <div className="overview-materials" aria-hidden="true"><span/><span/><span/></div>
      </section>
      <section id="collection" className="overview-collection" aria-label="Expandable portfolio sections">
        <div className="overview-index-label"><span>COLLECTION INDEX</span><span>07 SECTIONS / OPEN TO EXPLORE</span></div>
        <CollectionSection number="01" title="Behind the collection" subtitle="About Daniel Mekhail" open>
          <p className="large-copy">Software, systems, and the curiosity that connects them.</p>
          <p>I’m Daniel Mekhail. The Archive brings together my software and systems projects, including ApplyOS, THIS IS MUSIC, and my senior capstone, SafetyLocator.</p>
          <p>This is an evolving collection. Explore the original interfaces, the technology behind each project, and documented contributions below.</p>
        </CollectionSection>
        <CollectionSection number="02" title="ApplyOS" subtitle="Software & product / Job discovery and application tracking" tone="overview-applyos">
          <p className="eyebrow">EXHIBIT 001 / {project.category}</p>
          <h2>{project.title}</h2><p className="large-copy">{project.summary}</p>
          <ProjectUI project="jobscout"/>
          <p>{project.description}</p>
          {project.sections.map(([title, body]) => <section className="case-section" key={title}><h3>{title}</h3><p>{body}</p></section>)}
        </CollectionSection>
        <CollectionSection number="03" title="THIS IS MUSIC" subtitle="Team capstone / Music discovery and distributed systems" tone="overview-music">
          <CapstoneExhibit titleId="overview-music-title"/>
        </CollectionSection>
        <CollectionSection number="04" title="SafetyLocator" subtitle="Senior capstone / Mobile safety, quality assurance & testing" tone="overview-safety">
          <SafetyExhibit titleId="overview-safety-title"/>
        </CollectionSection>
        <CollectionSection number="05" title="Experience & education" subtitle="Background and documented contributions">
          <h2>Learning through building.</h2>
          <section className="case-section"><h3>NJIT / Senior capstone · Spring 2026</h3><p>SafetyLocator was Daniel’s IT491 team capstone. The capstone report credits him with test-case design and execution, peer testing feedback, and regression testing across project milestones.</p></section>
          <p>Employment history, degree details, and dates will be added once confirmed.</p>
        </CollectionSection>
        <CollectionSection number="06" title="Résumé" subtitle="Résumé availability">
          <h2>The résumé.</h2><p>A verified résumé is not available in this collection yet. The project studies above include the currently documented work and contributions.</p>
        </CollectionSection>
        <CollectionSection number="07" title="Contact & links" subtitle="Find Daniel beyond the museum">
          <h2>Continue the conversation.</h2><p>Explore Daniel’s repositories on GitHub. A preferred contact email and additional professional links will be added once confirmed.</p>
          <a className="primary" href="https://github.com/daniel-mek" target="_blank" rel="noopener noreferrer">Daniel on GitHub <span aria-hidden="true">↗</span></a>
        </CollectionSection>
      </section>
      <div className="overview-end"><span>There’s more than one way to explore.</span><Link href="/">Step into the museum <span aria-hidden="true">↗</span></Link></div>
    </main>
  </div>;
}
