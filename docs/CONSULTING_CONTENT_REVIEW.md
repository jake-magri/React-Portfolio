# Business & technology portfolio content review

December 6, 2026 — approved feature-branch scope.

## Source of truth
The approved two-page Business & Technology Consulting PDF at `public/documents/jake-magri-resume.pdf` is unchanged. Public HTML experience is centralized in `src/data/experience.js`. The previous software résumé LaTeX file is historical and must not overwrite the approved PDF.

## Preservation
- Eight employers, all 18 résumé accomplishment bullets, both selected projects, all education entries and both certifications.
- ImagineSoftware: CEO prototype presentations; 11 domains and 300+ fields; SSAS and potential data lake evaluation; 79 questions and four validation rounds; $60K upfront sale and recurring processing revenue; AWS retrieval pipeline, API/IAM integrations, Azure DevOps and patient billing-estimation workflow.
- Ally: 15+ teams, 300+ change requests, 98% on-time delivery, 15% less preparation time, 5% fewer deployment issues.
- Domtar: SAP ERP, C#, Tosca, OpenText ALM, 30% reduction in test cycle time, 99% defect-free releases.
- Accounting, part-time business ownership, retail sales and management, field crew leadership.
- Eight existing project routes retained; three additional case studies (billing estimation, SAP testing and the insurance database).
- Three existing engineering notes retained; three LinkedIn posts and one expanded philosophical essay added.
- Military service omitted per approved résumé. No private health or unrelated personal details. The short second philosophical post is incorporated as a passage in the essay, not separately published to LinkedIn.

## Boundaries
Reported metrics come from the approved résumé, not independently audited employer records. No client data or ownership of entire team systems is claimed. Billing estimation is a workflow-definition contribution, not a deployed product. Consulting copy describes focused engagements, scope and specialist needs rather than claiming an established consultancy or contractor network.

## Validation
Run `node scripts/audit-content.mjs`, `npm ci`, `npm run lint` and `npm run build`. The existing postbuild step regenerates sitemap/robots files. Preview mobile and desktop layouts; exercise contact email handoff and PDF download. The audit is not a substitute for production build or browser testing.

No dependency upgrades, hosting migration, contact backend or production deployment are part of this change.
