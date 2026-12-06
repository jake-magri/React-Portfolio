import styles from './BlogCard.module.css';
import Link from 'next/link';
export default function BlogCard({ title, category, excerpt, readMoreUrl }) {
  return <article className={styles.blogCard}><div className={styles.blogCard__content}><p className={styles.category}>{category}</p><h2 className={styles.blogCard__title}>{title}</h2><p className={styles.blogCard__excerpt}>{excerpt}</p><div className={styles.blogCard__linkContainer}><Link href={readMoreUrl} className={styles.blogCard__readMore}>Read insight →</Link></div></div></article>;
}
