import Link from 'next/link';
import styles from './AboutMe.module.css';
const focusAreas = [
  { title: 'Requirements & workflows', text: 'Understand business needs, clarify requirements, and map the information and processes a solution must support.' },
  { title: 'Systems & solution evaluation', text: 'Evaluate existing enterprise systems and technical options, supported by experience with SQL, APIs, and application development.' },
  { title: 'Validation & testing', text: 'Test solutions against reference outputs and business requirements, investigate discrepancies, and document limitations.' },
  { title: 'Technology delivery support', text: 'Review change records, facilitate release calls, communicate issues, and support documented enterprise release processes.' },
];
const highlights = [
  ['11', 'Business reporting domains'], ['300+', 'Reporting fields'],
  ['79', 'Business questions tested'], ['15+', 'Teams in the supported release process'],
];
export default function AboutMe() {
  return <main className={styles.pageShell}>
    <section className={styles.heroSection}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Jake Magri · Business Systems Analysis · Charlotte, NC</p>
        <h1>Business needs.<br />Practical systems.</h1>
        <p className={styles.heroText}>I work with business users and technical teams to understand requirements, evaluate systems, develop solutions and validate results. My experience spans healthcare technology, financial services and enterprise application testing.</p>
        <div className={styles.ctaRow}><Link href="/portfolio" className={styles.primaryCta}>Explore my work</Link><Link href="/resume" className={styles.secondaryCta}>Experience &amp; résumé</Link></div>
        <div className={styles.trustLine}>{['Business Systems', 'Requirements Analysis', 'Process Analysis', 'Functional Testing', 'Release Coordination'].map(skill => <span key={skill}>{skill}</span>)}</div>
      </div>
      <aside className={styles.heroCard} aria-label="Selected professional experience">
        <div className={styles.cardHeader}><span className={styles.statusDot} aria-hidden="true" /><span>Selected enterprise experience</span></div>
        <div className={styles.metricsGrid}>{highlights.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <p className={styles.cardNote}>Reporting requirements and validation at ImagineSoftware, and release process support at Ally Financial.</p>
      </aside>
    </section>
    <section className={styles.sectionBlock}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Professional foundation</p><h2>A technical foundation for business analysis.</h2><p>My Management Information Systems degree (3.92 GPA), full-stack development certificate, Azure Fundamentals and Certified Scrum Product Owner credentials complement experience in healthcare technology, financial services, and enterprise application testing.</p></div>
      <div className={styles.focusGrid}>{focusAreas.map(area => <article key={area.title} className={styles.focusCard}><h3>{area.title}</h3><p>{area.text}</p></article>)}</div>
      <div className={styles.trustLine}>{['C# / .NET', 'SQL / SSAS', 'AWS', 'Azure', 'REST APIs', 'ServiceNow', 'Jira'].map(skill => <span key={skill}>{skill}</span>)}</div>
    </section>
    <section className={styles.splitSection}>
      <div><p className={styles.eyebrow}>My next chapter</p><h2>Building experience in business systems analysis.</h2></div>
      <div className={styles.copyCard}><p>I’m pursuing Business Analyst, Business Systems Analyst, Technical Business Analyst and Functional Consultant roles in Charlotte. I enjoy working with stakeholders to clarify requirements, evaluate solutions and support implementation.</p><p>I want to build deeper experience in business analysis within an established team, contributing to clear requirements, practical process improvements and reliable solution validation.</p><div className={styles.ctaRow}><Link href="/contact" className={styles.secondaryCta}>Let’s talk about your team</Link><Link href="/blogs" className={styles.secondaryCta}>Read my insights</Link></div></div>
    </section>
  </main>;
}
