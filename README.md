<div align="center">

# Salik Hussain — Portfolio

**Computer Science student · NLP, retrieval and backend systems**

[![Live site](https://img.shields.io/badge/Live_site-Visit-14213D?style=for-the-badge&logo=googlechrome&logoColor=white)](https://salikhussain593-code.github.io)
[![Resume](https://img.shields.io/badge/Resume-PDF-E8A317?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://salikhussain593-code.github.io/resume.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/salik-hussain-7822a1388)
[![Email](https://img.shields.io/badge/Email-Contact-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:salikhussain593@gmail.com)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![Last commit](https://img.shields.io/github/last-commit/salikhussain593-code/salikhussain593-code.github.io?style=flat-square)

</div>

---

## Overview

The source of my professional portfolio. I am a BS Computer Science student at Iqra University, Islamabad (2026–2030), interested in reliable AI for Urdu, Roman Urdu and mixed Urdu-English text.

## For recruiters: a one-minute tour

| Looking for | Go to |
|---|---|
| Selected work | [Projects](https://salikhussain593-code.github.io/#projects) |
| Research direction and pilot results | [Research](https://salikhussain593-code.github.io/#research) |
| Roles and internships | [Experience](https://salikhussain593-code.github.io/#experience) |
| Problem solving | [Coding practice](https://salikhussain593-code.github.io/#coding) |
| Courses and certificates | [Certificates](https://salikhussain593-code.github.io/#certificates) |
| A printable summary | [Resume](https://salikhussain593-code.github.io/resume.pdf) |

## Highlighted work: PAKGOV-RAG

A bilingual Urdu-English retrieval-augmented generation pilot on the Constitution of Pakistan.

```mermaid
flowchart LR
    A[PDF ingestion] --> B[Chunking]
    B --> C[BM25]
    B --> D[Dense retrieval]
    C --> E[Hybrid RRF]
    D --> E
    E --> F[Answer with citations]
    F --> G[Failure analysis]
```

| Retriever | Recall@5 | Recall@10 | MRR |
|---|---|---|---|
| BM25 | 0.640 | 0.680 | 0.469 |
| Dense | 0.620 | 0.740 | 0.535 |
| **Hybrid RRF** | **0.740** | **0.820** | **0.605** |

*Self-run evaluation on 50 questions; not independently verified.* [View the repository](https://github.com/salikhussain593-code/PAKGOV-RAG-project)

## Site features

- Keyword search across the page, with links to the matching section
- Project filters and a light/dark theme
- Latest repositories loaded from the GitHub API
- Responsive layout, keyboard focus styles and reduced-motion support

## Architecture

```mermaid
flowchart TD
    V([Visitor]) --> P[GitHub Pages]
    P --> H[index.html]
    H --> S[css/style.css]
    H --> J[js/app.js]
    J --> G[(GitHub REST API)]
    H --> R[resume.pdf]
```

## Project structure

```text
.
├── index.html      Main portfolio
├── cv.html         Web CV
├── resume.pdf      Downloadable resume
├── 404.html        Not-found page
├── css/style.css   Design and themes
└── js/app.js       Search, filters, theme, GitHub feed
```

## Run locally

```bash
git clone https://github.com/salikhussain593-code/salikhussain593-code.github.io.git
cd salikhussain593-code.github.io
python -m http.server 8000
```

Open `http://localhost:8000`.

---

<div align="center">

**Open to mentorship, research collaboration and software opportunities.**

[salikhussain593@gmail.com](mailto:salikhussain593@gmail.com)

</div>
