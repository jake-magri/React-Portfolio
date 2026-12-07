import useEmailFallback from '../hooks/useEmailFallback';
import SiteHead from '../components/SiteHead';
import Link from 'next/link';
import styles from '../components/Projects-Page/Projects.module.css';
const focusAreas = [
  ['Business discovery', 'Understand workflows, requirements and operational constraints.'],
  ['Solution evaluation', 'Assess existing tools, integrations and automation opportunities.'],
  ['Implementation support', 'Clarify functional requirements and support implementation within an established team.'],
  ['Solution validation', 'Compare results against business requirements and communicate discrepancies.'],
];
const emailDraft = 'mailto:jake.magri2@gmail.com?subject=Business%20and%20technology%20inquiry';
const gmailDraft = 'https://mail.google.com/mail/?view=cm&fs=1&to=jake.magri2%40gmail.com&su=Business%20and%20technology%20inquiry';
export default function ConsultingPage() {
  const { fallbackUrl, scheduleHint } = useEmailFallback();
  function handleEmailClick(event) {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) scheduleHint(gmailDraft);
  }
  return <><SiteHead title="Business Analysis Approach | Jake Magri" description="An approach to business requirements, workflow discovery, solution evaluation and functional validation." />
    <main className={styles.pageShell}>
      <header className={styles.heroBlock}><p className={styles.eyebrow}>Business analysis approach · Charlotte, NC</p><h1 className={styles.portfolioHeader}>Practical solutions to business problems.</h1><p className={styles.portfolioHeaderP}>Technology is most valuable when it addresses a clearly understood business need. My approach begins with understanding operations, identifying opportunities for improvement and evaluating practical solutions.</p></header>
      <section className={styles.detailShell} aria-labelledby="focus-heading">
        <div className={styles.detailSection}><h2 id="focus-heading">Areas of focus</h2><div className={styles.caseStudyGrid}>{focusAreas.map(([title,description]) => <article key={title} className={styles.caseStudyCard}><h3>{title}</h3><p>{description}</p></article>)}</div><p>These are areas I want to deepen in my next business analyst role, building on my experience with enterprise systems and technical implementation.</p><Link href="/portfolio">Explore relevant work →</Link></div>
        <div className={styles.detailSection}><h2>Hiring for a business analyst role?</h2><p>I’m interested in roles involving requirements, systems analysis and implementation support.</p><a className={styles.primaryCta} href={emailDraft} onClick={handleEmailClick}>Contact me about a role</a><div className={styles.emailHint} aria-live="polite">{fallbackUrl && <>Nothing opened? <a href={fallbackUrl}>Open in Gmail</a></>}</div></div>
      </section>
    </main></>;
}
