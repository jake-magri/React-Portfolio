import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';
import { projects } from '../../data/projects';
export default function Projects() {
  return <main className={styles.pageShell}><section className={styles.heroBlock}><p className={styles.eyebrow}>Selected work</p><h1 className={styles.portfolioHeader}>Business problems. Practical solutions.</h1><p className={styles.portfolioHeaderP}>Explore my contributions to business systems, enterprise AI, implementation, operational improvement and technology delivery. Each case study explains the problem, my contribution, validation and the limits of what it demonstrates.</p></section><div className={styles.caseStudyGrid}>{projects.map(p => <ProjectCard key={p.slug} {...p} />)}</div></main>;
}
