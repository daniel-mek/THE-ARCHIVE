export default function SafetyExhibit({ onReturn, titleId="panel-title" }: { onReturn?: () => void; titleId?: string }) {
  return <>
    <p className="eyebrow">EXHIBIT 003 / SENIOR CAPSTONE · NJIT · SPRING 2026</p>
    <h2 id={titleId}>SafetyLocator.</h2>
    <p className="large-copy">Personal safety, connected to community.</p>
    <div className="safety-study">
      <figure>
        <img src="/exhibits/safety/home.png" alt="Safety Locator mobile home screen with safety status, I Feel Unsafe, Report Lost Person, and Community Feed actions"/>
        <figcaption>Original project screenshot · Mobile home screen</figcaption>
      </figure>
      <div>
        <p className="eyebrow">DANIEL’S CONTRIBUTION</p>
        <h3>Quality assurance & testing</h3>
        <p>The capstone documentation credits Daniel with designing and executing test cases, documenting peer testing feedback, and running regression tests across project milestones.</p>
        <dl><dt>Project</dt><dd>IT491 senior capstone · Team project</dd><dt>Mobile client</dt><dd>React Native · Expo · Expo Router</dd><dt>Backend</dt><dd>Node.js · Express · PostgreSQL</dd><dt>Focus</dt><dd>Safety check-ins, trusted contacts, location sharing, and community alerts</dd></dl>
      </div>
    </div>
    <section className="case-section"><h3>01 / A clear starting point</h3><p>The home screen brings safety status and three primary actions together: start a safety timer, report a lost person, and explore the community feed. The project’s goal is to connect individual check-ins with trusted contacts and nearby community support.</p></section>
    <section className="case-section"><h3>02 / Testing the experience</h3><p>Daniel’s documented role spans feature test cases, peer user testing, and regression testing. The capstone report discusses authentication, location permissions, and circle-management flows as evaluation areas.</p></section>
    <section className="case-section"><h3>03 / Mobile-first development</h3><p>The repository includes a React Native / Expo client, Expo Router navigation, and Expo Location integration. Its Express API exposes routes for location, circles, safety timers, alerts, and community features; the backend package uses PostgreSQL through the pg client.</p></section>
    <p className="source-note">Based on the daniel-mek/SafetyLocator repository, the team’s capstone documentation, and the original app screenshot. Daniel’s role is attributed to the capstone report. This exhibit does not run the safety service; alert delivery, deployment status, and safety outcomes have not been independently verified.</p>
    <a className="text-button" href="https://github.com/daniel-mek/SafetyLocator" target="_blank" rel="noreferrer">View project repository ↗</a>
    {onReturn&&<><br/><button className="text-button" onClick={onReturn}>← Return to the atrium</button></>}
  </>;
}
