import styles from './BlogPost.module.css';
import Link from 'next/link';
export default function BlogPost({ post }) {
  const { title, content, category, source } = post;
  return <main className={styles.pageShell}><article className={styles.postShell}><Link href="/blogs" className={styles.backLink}>← Back to insights</Link><p>{category}</p><h1>{title}</h1>{source ? <p>{source} · <a href="https://www.linkedin.com/in/jakemagri/" target="_blank" rel="noopener noreferrer">LinkedIn profile</a></p> : <p>General design considerations, not a production benchmark.</p>}<div className={styles.postContent} dangerouslySetInnerHTML={{ __html: content }} /></article></main>;
}
