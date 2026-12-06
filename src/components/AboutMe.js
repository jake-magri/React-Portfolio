import Link from 'next/link';
import styles from './AboutMe.module.css';
const focusAreas = [
  { title: 'Business analysis', text: 'Requirements discovery, process analysis, stakeholder engagement and solution evaluation.' },
  { title: 'Technology solutions', text: 'Enterprise applications, AI, cloud, data architecture and integrations, grounded in hands-on engineering experience.' },
  { title: 'Implementation & delivery', text: 'Cross-functional coordination, functional validation, change management and operational readiness.' },
  { title: 'Business operations', text: 'Financial analysis, entrepreneurship, customer engagement and team leadership.' },
];
const highlights = [
  ['15+', 'Engineering teams coordinated'], ['98%', 'On-time release delivery supported'],
  ['11', 'Business reporting domains'], ['$60K', 'Upfront enterprise sale supported'],
];
export default function AboutMe() {
  return <main className={styles.pageShell}>
    <section className={styles.heroSection}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Jake Magri · Business &amp; Technology · Charlotte, NC</p>
        <h1>Business insight.<br />Technical execution.</h1>
        <p className={styles.heroText}>I connect strategic goals with technical execution to build useful, reliable systems. My experience spans enterprise AI, business systems analysis, technology delivery, financial analysis and operational leadership.</p>
        <div className={styles.ctaRow}><Link href="/portfolio" className={styles.primaryCta}>Explore my work</Link><Link href="/resume" className={styles.secondaryCta}>Experience &amp; résumé</Link></div>
        <div className={styles.trustLine}>{['Business Systems', 'Solution Design', 'Technology Delivery', 'AI & Automation', 'Cloud & Data'].map(skill => <span key={skill}>{skill}</span>)}</div>
      </div>
      <aside className={styles.heroCard} aria-label="Selected professional experience">
        <div className={styles.cardHeader}><span className={styles.statusDot} aria-hidden="true" /><span>Selected enterprise experience</span></div>
        <div className={styles.metricsGrid}>{highlights.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <p className={styles.cardNote}>Healthcare AI initiatives at ImagineSoftware and enterprise release coordination at Ally Financial.</p>
      </aside>
    </section>
    <section className={styles.sectionBlock}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Professional foundation</p><h2>Business context meets technical depth.</h2><p>My Management Information Systems degree (3.92 GPA), full-stack development certificate, Azure Fundamentals and Certified Scrum Product Owner credentials complement experience in healthcare technology, financial services, enterprise testing and business operations.</p></div>
      <div className={styles.focusGrid}>{focusAreas.map(area => <article key={area.title} className={styles.focusCard}><h3>{area.title}</h3><p>{area.text}</p></article>)}</div>
      <div className={styles.trustLine}>{['C# / .NET', 'SQL / SSAS', 'AWS', 'Azure', 'REST APIs', 'ServiceNow', 'Jira'].map(skill => <span key={skill}>{skill}</span>)}</div>
    </section>
    <section className={styles.splitSection}>
      <div><p className={styles.eyebrow}>My next chapter</p><h2>Understanding the problem. Delivering the solution.</h2></div>
      <div className={styles.copyCard}><p>I’m exploring business and technology consulting, business systems analysis, implementation and technical delivery roles in Charlotte. I enjoy talking with users, evaluating practical solutions and working with people who bring complementary expertise.</p><p>I value clear scope, shared accountability and the opportunity to learn through real delivery. Outside of work, I enjoy music, fitness and working outdoors.</p><div className={styles.ctaRow}><Link href="/contact" className={styles.secondaryCta}>Let’s talk about your team</Link><Link href="/blogs" className={styles.secondaryCta}>Read my insights</Link></div></div>
    </section>
  </main>;
}
