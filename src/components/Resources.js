import styles from './Resources.module.css';
const references = [
 ['IIBA standards and resources', 'Business analysis', 'Business analysis standards, techniques and professional development.', 'https://www.iiba.org/'],
 ['Project Management Institute', 'Project delivery', 'Project management practices, standards and professional development.', 'https://www.pmi.org/'],
 ['Scrum Guide', 'Agile delivery', 'The official definition of Scrum and its accountabilities, events and artifacts.', 'https://scrumguides.org/'],
 ['Azure Architecture Center', 'Solution design', 'Architecture guidance, patterns and technology choices for cloud solutions.', 'https://learn.microsoft.com/en-us/azure/architecture/'],
 ['AWS Well-Architected', 'Cloud architecture', 'Guidance for evaluating cloud workloads across operational and technical trade-offs.', 'https://aws.amazon.com/architecture/well-architected/'],
 ['NIST AI Risk Management Framework', 'Responsible AI', 'A framework for identifying and managing AI risks.', 'https://www.nist.gov/itl/ai-risk-management-framework'],
 ['C# documentation', 'C# / .NET', 'Language reference, examples, and .NET development guidance.', 'https://learn.microsoft.com/en-us/dotnet/csharp/'],
 ['SQL Server documentation', 'SQL', 'T-SQL reference, database concepts, and query documentation.', 'https://learn.microsoft.com/en-us/sql/'],
 ['Azure documentation', 'Azure', 'Cloud services, architecture, administration, and reliability guidance.', 'https://learn.microsoft.com/en-us/azure/'],
 ['Python documentation', 'Python', 'Language and standard library references for scripts and integrations.', 'https://docs.python.org/3/'],
 ['TypeScript documentation', 'TypeScript', 'The handbook and reference for typed JavaScript applications.', 'https://www.typescriptlang.org/docs/'],
];
export default function Resources() { return <main className={styles.pageShell}><section className={styles.heroBlock}><p className={styles.eyebrow}>Professional references</p><h1>Know the principles. Understand the tools.</h1><p>Resources for business analysis, technology delivery, solution architecture, responsible AI and hands-on development.</p></section><section className={styles.resourceGrid}>{references.map(([name,category,description,url]) => <article key={name} className={styles.resourceCard}><div><span className={styles.categoryBadge}>{category}</span><h2>{name}</h2><p>{description}</p></div><a href={url} className={styles.learnMore} target="_blank" rel="noopener noreferrer">Open official resource ↗</a></article>)}</section></main>; }
