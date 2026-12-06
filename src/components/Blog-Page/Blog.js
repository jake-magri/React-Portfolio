import { blogData } from '../../data/blogData';
import BlogCard from './BlogCard';
import styles from './Blog.module.css';
import SlidingText from '../SlidingText';
export default function Blogs() {
  return <main className={styles.pageShell}>
    <section className={styles.heroBlock}>
      <SlidingText direction="top" text={<><p className={styles.eyebrow}>Insights</p><h1 className={styles.blogHeader}>Perspectives on business, technology and progress.</h1></>} />
      <SlidingText direction="fade" text={<p className={styles.blogHeaderP}>Reflections on solution design, organizational execution, automation and the human judgment that brings them together. Engineering notes explore design considerations rather than claim production benchmarks.</p>} />
    </section>
    <section className={styles.blogGrid}>{blogData.map(blog => <BlogCard key={blog.slug} title={blog.title} category={blog.category} readMoreUrl={'/blogs/' + blog.slug} excerpt={blog.excerpt} />)}</section>
  </main>;
}
