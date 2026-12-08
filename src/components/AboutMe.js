import Link from 'next/link';
import styles from './AboutMe.module.css';
const focusAreas = [
  { title: 'Requirements & workflows', text: 'Elicit ambiguous stakeholder needs, clarify business problems, map workflows and translate requirements into technical specifications and project milestones.' },
  { title: 'Systems & solution evaluation', text: 'Investigate enterprise data and systems, evaluate technical feasibility and recommend practical solutions using SQL, APIs and application development experience.' },
  { title: 'Validation & testing', text: 'Test solutions against reference outputs and business requirements, investigate discrepancies, and document limitations.' },
  { title: 'Technology delivery support', text: 'Facilitate scope reviews and release ceremonies, coordinate change approvals, track issues and support controlled deployments.' },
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
        <p className={styles.heroText}>I work with stakeholders to understand business problems, gather requirements, analyze supporting data and recommend technical solutions. I collaborate with engineering teams to translate those requirements into actionable specifications, support solution validation and coordinate with relevant teams throughout development, QA and release.</p>
        <div className={styles.ctaRow}><Link href="/portfolio" className={styles.primaryCta}>Explore my work</Link><Link href="/resume" className={styles.secondaryCta}>Experience &amp; résumé</Link></div>
        <div className={styles.trustLine}>{['Business Systems', 'Requirements Analysis', 'Process Analysis', 'Functional Testing', 'Release Coordination'].map(skill => <span key={skill}>{skill}</span>)}</div>
      </div>
      <aside className={styles.heroCard} aria-label="Selected professional experience">
        <div className={styles.cardHeader}><span className={styles.statusDot} aria-hidden="true" /><span>Selected enterprise experience</span></div>
        <div className={styles.metricsGrid}>{highlights.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <p className={styles.cardNote}>Stakeholder discovery, data analysis and solution validation at ImagineSoftware; enterprise release coordination and process improvement at Ally Financial.</p>
      </aside>
    </section>
    <section className={styles.sectionBlock}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Professional foundation</p><h2>A technical foundation for business analysis.</h2><p>My Management Information Systems degree (3.92 GPA), full-stack development certificate, Azure Fundamentals and Certified Scrum Product Owner credentials complement experience in healthcare technology, financial services, and enterprise application testing.</p></div>
      <div className={styles.focusGrid}>{focusAreas.map(area => <article key={area.title} className={styles.focusCard}><h3>{area.title}</h3><p>{area.text}</p></article>)}</div>
      <div className={styles.trustLine}>{['C# / .NET', 'SQL / SSAS', 'Python', 'AWS', 'Azure', 'REST APIs', 'ServiceNow', 'Jira / JQL'].map(skill => <span key={skill}>{skill}</span>)}</div>
    </section>
    <section className={styles.splitSection}>
      <div><p className={styles.eyebrow}>My next chapter</p><h2>Building experience in business systems analysis.</h2></div>
      <div className={styles.copyCard}><p>I’m pursuing Business Analyst I–II and Business Systems Analyst opportunities in Charlotte, with a focus on business requirements, data analysis, process improvement and technology delivery.</p><p>I’m continuing to deepen my data analysis and responsible AI implementation skills while contributing to collaborative, well-defined technology delivery processes.</p><div className={styles.ctaRow}><Link href="/contact" className={styles.secondaryCta}>Let’s talk about your team</Link><Link href="/blogs" className={styles.secondaryCta}>Read my insights</Link></div></div>
    </section>
  </main>;
}
