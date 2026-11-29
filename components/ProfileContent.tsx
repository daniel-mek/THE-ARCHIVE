import { experience, profile, skills } from '../lib/profile';

export function ProfileBio() {
  return <><p className="large-copy">{profile.summary}</p><p>{profile.bio}</p><p>{profile.focus}</p></>;
}

export function ProfileLinks() {
  return <div className="profile-links">
    <a className="text-button" href={`mailto:${profile.email}`}>{profile.email} ↗</a>
    <a className="text-button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    <a className="text-button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
  </div>;
}

export function ResumeLinks() {
  return <div className="profile-links">
    <a className="primary" href={profile.resume} download="Daniel-Mekhail-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
    <a className="text-button" href={profile.resume} target="_blank" rel="noopener noreferrer">View PDF ↗</a>
  </div>;
}

export function ProfileBackground() {
  return <>
    {experience.map(job => <section className="case-section" key={job.company}>
      <p className="eyebrow">{job.dates} / {job.location}</p>
      <h3>{job.company}</h3><p className="profile-role">{job.role}</p>
      <ul className="profile-list">{job.points.map(point => <li key={point}>{point}</li>)}</ul>
    </section>)}
    <section className="case-section"><p className="eyebrow">EDUCATION / MAY 2026</p><h3>New Jersey Institute of Technology</h3><p>B.S. Information Technology</p><p>Coursework: Systems Integration, Systems Administration, Computer Systems Security, Database Design & Management, Computer Systems & Networks, Computer Forensics, and Senior Capstone.</p><p>Leadership & service: SAT tutoring (200+ hours), Coptic Society Executive Board, and Bolivia Service Trip Volunteer.</p></section>
    <section className="case-section"><h3>Technical skills</h3><dl className="profile-skills">{skills.map(([title,body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl></section>
    <p className="source-note">Background and skills from Daniel’s supplied résumé.</p>
  </>;
}
