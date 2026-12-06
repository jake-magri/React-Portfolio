import useEmailFallback from '../hooks/useEmailFallback';
import SiteHead from '../components/SiteHead';
import Link from 'next/link';
import styles from '../components/Projects-Page/Projects.module.css';
const focusAreas = [
  ['Business discovery', 'Understand workflows, requirements and operational constraints.'],
  ['Solution evaluation', 'Assess existing tools, integrations and automation opportunities.'],
  ['Implementation planning', 'Define scope, deliverables, dependencies and specialist requirements.'],
  ['Delivery coordination', 'Align stakeholders, validate outcomes and support adoption.'],
];
const emailDraft = 'mailto:jake.magri2@gmail.com?subject=Business%20and%20technology%20inquiry';
const gmailDraft = 'https://mail.google.com/mail/?view=cm&fs=1&to=jake.magri2%40gmail.com&su=Business%20and%20technology%20inquiry';
export default function ConsultingPage() {
  const { fallbackUrl, scheduleHint } = useEmailFallback();
  function handleEmailClick(event) {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) scheduleHint(gmailDraft);
  }
  return <><SiteHead title="Business & Technology Consulting | Jake Magri" description="Discuss focused business and technology projects in Charlotte, NC, from workflow discovery and solution evaluation to implementation planning." />
    <main className={styles.pageShell}>
      <header className={styles.heroBlock}><p className={styles.eyebrow}>Business &amp; technology consulting · Charlotte, NC</p><h1 className={styles.portfolioHeader}>Practical solutions to business problems.</h1><p className={styles.portfolioHeaderP}>Technology is most valuable when it addresses a clearly understood business need. My approach begins with understanding operations, identifying opportunities for improvement and evaluating practical solutions.</p></header>
      <section className={styles.detailShell} aria-labelledby="focus-heading">
        <div className={styles.detailSection}><h2 id="focus-heading">Areas of focus</h2><div className={styles.caseStudyGrid}>{focusAreas.map(([title,description]) => <article key={title} className={styles.caseStudyCard}><h3>{title}</h3><p>{description}</p></article>)}</div><p>I’m open to focused engagements within my experience. Scope, capacity and the need for additional specialist expertise would be evaluated before committing to delivery.</p><Link href="/portfolio">Explore relevant work →</Link></div>
        <div className={styles.detailSection}><h2>Have a business problem in mind?</h2><p>Let’s discuss your objectives and whether a focused engagement would be a good fit.</p><a className={styles.primaryCta} href={emailDraft} onClick={handleEmailClick}>Email me about a project</a><div className={styles.emailHint} aria-live="polite">{fallbackUrl && <>Nothing opened? <a href={fallbackUrl}>Open in Gmail</a></>}</div></div>
      </section>
    </main></>;
}
