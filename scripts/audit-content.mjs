import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const load = async source => import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const { experience, skills, projects: selected, credentials } = await load(read('src/data/experience.js'));
const all = experience;
assert.deepEqual(all.map(entry => entry[0]), ['ImagineSoftware','Brooksource (Ally Financial)','Domtar']);
assert.equal(all.reduce((count, entry) => count + entry[3].length, 0), 19);
const content = JSON.stringify(all);
for (const term of ['CEO','11 business domains','300+ fields','SSAS','data lake','79 RCM','four formal','MVP','recurring processing revenue','$60K','AWS Textract','EventBridge','API Gateway','IAM','insurance eligibility','payer fee schedules','Azure DevOps','15+ engineering teams','three Jira dashboards','Python','JQL','GitLab CI/CD','LaunchDarkly','Gantt charts','RDP','Storefront','Mobile','continuous improvement','overseas','Azure DevOps Wiki','Tricentis Tosca']) assert.ok(content.includes(term), 'Missing experience detail: ' + term);
assert.ok(!/300\+ change requests|98%|30%|99%|OpenText ALM|Transportation Advisors|Magri Exterior Services|Skechers/.test(content));
assert.equal(selected.length, 2);
assert.equal(credentials.length, 5);
assert.ok(JSON.stringify(credentials).includes('AZ-900') && JSON.stringify(credentials).includes('CSPO'));
assert.ok(skills.length >= 4);
const { projects } = await load(read('src/data/projects.js'));
const slugs = projects.map(p => p.slug);
assert.equal(new Set(slugs).size, slugs.length);
for (const slug of ['outreachflow','reporting-assistant','document-processing','knowledge-retrieval','release-coordination','volt-underground','hi-pub','ai-receptionist','patient-billing-estimation','sap-erp-test-automation','insurance-company-database']) assert.ok(slugs.includes(slug), 'Missing project route: ' + slug);
for (const project of projects) {
  for (const key of ['title','category','summary','stack','problem','validation','boundary']) assert.ok(project[key], project.slug + ': ' + key);
  assert.ok(project.contribution.length > 0);
  if (project.image) assert.ok(existsSync(new URL('../public' + project.image, import.meta.url)));
}
for (const [slug] of selected) assert.ok(slugs.includes(slug));
// Next.js handles these local image imports; remove them only for the data audit.
const clean = read('src/data/blogData.js').replace(/^import (\w+) from ['"][^'"]+['"];\s*$/gm, 'const $1 = null;');
const { blogData } = await load(clean);
const blogSlugs = blogData.map(post => post.slug);
assert.equal(new Set(blogSlugs).size, blogSlugs.length);
for (const slug of ['document-intelligence-workflows','building-trustworthy-retrieval-systems','natural-language-reporting','the-measure-of-progress','where-software-projects-stall','not-every-ai-problem-needs-a-better-model','preserving-the-craft-in-the-age-of-ai']) assert.ok(blogSlugs.includes(slug), 'Missing insight: ' + slug);
for (const post of blogData) assert.ok(post.content && post.category && post.excerpt);
const pdf = readFileSync(new URL('../public/documents/jake-magri-resume.pdf', import.meta.url));
const hash = createHash('sha1').update('blob ' + pdf.length + '\0').update(pdf).digest('hex');
assert.equal(hash, 'ade6cd876c2ec54b9b351db40b9392ef9c706400', 'Approved résumé PDF changed; review and update the audit intentionally');
for (const path of ['src/components/AboutMe.js','src/components/Resume.js','src/components/header/nav/NavTabs.js','src/components/footer/Footer.js','src/components/SiteHead.js','src/pages/_app.js','src/pages/index.js','src/pages/contact.js','src/pages/consulting.js','src/pages/resume.js','src/pages/blogs.js','src/pages/portfolio.js','src/pages/resources.js','src/pages/case-studies.js']) assert.ok(!/Software Developer|Jake-Magri-Software-Resume|Army National Guard/.test(read(path)), 'Outdated branding or omitted service in ' + path);
console.log('Content audit passed: 3 employers, 19 experience bullets, ' + projects.length + ' project routes, ' + blogData.length + ' insight routes, approved master Business Systems Analyst PDF.');
