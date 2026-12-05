# Sathana S – Portfolio

Static single-page portfolio (HTML/CSS/vanilla JS). No build step, no dependencies.

## Structure
```
portfolio/
├── index.html
├── css/style.css
├── js/main.js
├── assets/Sathana_Resume.pdf
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Run locally
```
python3 -m http.server 8000     # then open http://localhost:8000
```

## Before you publish
1. Contact form: create a free form at formspree.io, paste its URL into `data-endpoint=""` on the `<form id="contactForm">` in index.html. Until then the form opens the visitor's email app.
2. Project links: swap the GitHub search links in index.html for the exact repo URLs (and add `Live demo` links for the Streamlit apps).
3. Canonical / OG URLs: change `sathana495.github.io/portfolio` if your URL differs.
4. Skill-bar percentages are self-assessed estimates. Adjust to what you're comfortable defending in an interview.

## Deploy
**GitHub Pages:** push to repo `portfolio` → Settings → Pages → Deploy from branch `main` / root. Live at https://sathana495.github.io/portfolio/

**Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo (build command: none, publish dir: `.`).

**Vercel:** `npm i -g vercel && vercel --prod` in the folder (framework: Other, no build).

## Enhancements
- Add Streamlit live-demo links + screenshots / GIFs per project
- Confusion matrix / accuracy charts on project cards
- Blog or case studies for each model (problem → data → approach → result)
- Plausible/GA analytics, a custom domain, and a 1200×630 og-image
- Kaggle / LeetCode badges, testimonials from internship mentors
