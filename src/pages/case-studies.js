import Link from 'next/link';
import SiteHead from '../components/SiteHead';
import styles from '../components/Projects-Page/Projects.module.css';
const steps = [
  ['Understand the business', 'Talk with users and stakeholders, clarify the problem, map the workflow and define what a useful outcome looks like.'],
  ['Evaluate solutions', 'Compare existing tools and implementation options, considering business value, technical constraints, risk and specialist expertise.'],
  ['Plan and implement', 'Define scope, ownership and dependencies. Contribute technically where appropriate and coordinate with people who have complementary expertise.'],
  ['Validate and review', 'Test against agreed requirements, investigate discrepancies, communicate risks and incorporate stakeholder feedback.'],
  ['Deliver and learn', 'Document decisions, coordinate handoffs and support adoption. Use the experience to improve future delivery.'],
];
export default function Page() { return <><SiteHead title="How I Work | Jake Magri" description="An approach to business discovery, solution evaluation, implementation, validation and coordinated technology delivery." /><main className={styles.pageShell}><header className={styles.heroBlock}><p className={styles.eyebrow}>How I work</p><h1 className={styles.portfolioHeader}>Understand the problem. Deliver the solution.</h1><p className={styles.portfolioHeaderP}>Clear scope, shared context and thoughtful review connect business objectives with technical execution.</p></header><section className={styles.caseStudyGrid}>{steps.map(([title,description]) => <article key={title} className={styles.caseStudyCard}><h2>{title}</h2><p>{description}</p></article>)}</section><div className={styles.heroBlock}><Link href="/portfolio" className={styles.primaryCta}>Explore selected work</Link></div></main></>; }
