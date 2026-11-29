import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import CapstoneExhibit from '../../components/CapstoneExhibit';
import SafetyExhibit from '../../components/SafetyExhibit';
import ProjectUI from '../../components/ProjectUI';
import { project } from '../../lib/content';
import { ProfileBio, ProfileBackground, ProfileLinks, ResumeLinks } from '../../components/ProfileContent';
import CollectionIndex from '../../components/CollectionIndex';
import { profile } from '../../lib/profile';
import './overview.css';

export const metadata: Metadata = {
  title: 'Portfolio overview — Daniel Mekhail / The Archive',
  description: 'Explore Daniel Mekhail’s project studies, background, and résumé information in one expandable portfolio overview.',
};

function CollectionSection({ number, title, subtitle, children, tone, image, open = false }: {
  number: string; title: string; subtitle: string; children: ReactNode; tone?: string; image?: string; open?: boolean;
}) {
  return <details className={`overview-section ${tone || ''}`} open={open}>
    <summary>
      <span className="overview-number" aria-hidden="true">{number}</span>
      <span className="overview-label"><strong>{title}</strong><span>{subtitle}</span></span>
      {image&&<span className="overview-thumbnail" aria-hidden="true"><img src={image} alt="" loading="lazy" width={112} height={68}/></span>}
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
        <div className="overview-quicklinks"><a href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a><a href={`mailto:${profile.email}`}>Get in touch <span aria-hidden="true">↗</span></a></div>
        <div className="overview-materials" aria-hidden="true"><span/><span/><span/></div>
      </section>
      <section id="collection" className="overview-collection" aria-label="Expandable portfolio sections">
        <CollectionIndex>
        <CollectionSection number="01" title="Behind the collection" subtitle="About Daniel Mekhail">
          <ProfileBio/>
        </CollectionSection>
        <CollectionSection number="02" title="ApplyOS" subtitle="Software & product / Job discovery and application tracking" tone="overview-applyos" image="/exhibits/applyos/login.png">
          <p className="eyebrow">EXHIBIT 001 / {project.category}</p>
          <h2>{project.title}</h2><p className="large-copy">{project.summary}</p>
          <ProjectUI project="jobscout"/>
          <p>{project.description}</p>
          {project.sections.map(([title, body]) => <section className="case-section" key={title}><h3>{title}</h3><p>{body}</p></section>)}
        </CollectionSection>
        <CollectionSection number="03" title="THIS IS MUSIC" subtitle="Team capstone / Music discovery and distributed systems" tone="overview-music" image="/exhibits/music/home-preview.jpg">
          <CapstoneExhibit titleId="overview-music-title"/>
        </CollectionSection>
        <CollectionSection number="04" title="SafetyLocator" subtitle="Senior capstone / Mobile safety, quality assurance & testing" tone="overview-safety" image="/exhibits/safety/home.png">
          <SafetyExhibit titleId="overview-safety-title"/>
        </CollectionSection>
        <CollectionSection number="05" title="Experience & education" subtitle="Merck · GSY Tax Group · NJIT · Technical skills">
          <h2>Experience, applied.</h2><ProfileBackground/>
        </CollectionSection>
        <CollectionSection number="06" title="Résumé" subtitle="View or download the PDF">
          <h2>The résumé.</h2><p>Experience, education, technical skills, and project contributions in one document. Download Daniel’s supplied résumé or open it in your browser.</p><ResumeLinks/>
        </CollectionSection>
        <CollectionSection number="07" title="Contact & links" subtitle="Find Daniel beyond the museum">
          <h2>Continue the conversation.</h2><p>Based in Monroe Township, New Jersey. Get in touch by email, connect on LinkedIn, or explore my work on GitHub.</p><ProfileLinks/>
        </CollectionSection>
        </CollectionIndex>
      </section>
      <div className="overview-end"><span>There’s more than one way to explore.</span><Link href="/">Step into the museum <span aria-hidden="true">↗</span></Link></div>
    </main>
  </div>;
}
