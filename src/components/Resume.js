import Link from 'next/link';
import styles from './Resume.module.css';
import { summary, skills, experience, operations, projects, credentials } from '../data/experience';
const resumePath = '/documents/jake-magri-resume.pdf';
function ExperienceGroup({ title, entries, id }) {
  return <section id={id} className={styles.experience}><h2>{title}</h2>{entries.map(([company,role,dates,bullets]) => <article key={company}><p className={styles.eyebrow}>{dates} · Charlotte, NC</p><h3>{role} · {company}</h3><ul>{bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></article>)}</section>;
}
export default function Resume() {
  return <main className={styles.pageShell}>
    <section className={styles.heroBlock}><p className={styles.eyebrow}>Business &amp; technology consulting · Implementation &amp; delivery</p><h1 className={styles.resumeHeader}>Experience &amp; credentials.</h1><p className={styles.resumeHeaderText}>{summary}</p><div className={styles.ctaRow}><a className={styles.primaryCta} href={resumePath} download="Jake-Magri-Business-Technology-Consulting.pdf">Download résumé</a><a className={styles.secondaryCta} href="#experience">Read experience</a></div></section>
    <section className={styles.skillGrid} aria-label="Core competencies">{skills.map(([title,items]) => <article key={title} className={styles.stackCategory}><h2>{title}</h2><div className={styles.skillPillContainer}>{items.map(skill => <span key={skill} className={styles.skillPill}>{skill}</span>)}</div></article>)}</section>
    <ExperienceGroup title="Professional experience" entries={experience} id="experience" />
    <ExperienceGroup title="Business ownership & operations experience" entries={operations} id="operations" />
    <section className={styles.experience}><h2>Selected projects</h2>{projects.map(([slug,title,description]) => <article key={slug}><h3>{slug === 'outreachflow' ? <Link href={'/projects/' + slug}>{title}</Link> : title}</h3><p>{description}</p></article>)}</section>
    <section className={styles.experience}><h2>Education &amp; certifications</h2>{credentials.map(([institution,credential]) => <p key={credential}><strong>{institution}</strong><br />{credential}</p>)}</section>
    <details className={styles.experience}><summary>Preview résumé PDF</summary><iframe src={resumePath} title="Jake Magri business and technology consulting résumé" width="100%" height="850" loading="lazy" /><p><a href={resumePath}>Open the résumé directly</a> if your browser cannot display the preview.</p></details>
  </main>;
}
