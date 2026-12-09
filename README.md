# Sharina Adem – Personal Portfolio

**Author:** Sharina Adem
**Course:** IT 110 – Final Project (JSON-Driven Personal Portfolio Website)

- **Repository:** https://github.com/sharinaadem/personal-portfolio
- **Live site:** https://sharinaadem.github.io/personal-portfolio/

## Description
A personal portfolio website that shows my profile, skills, projects, education, and contact links. All of the content lives in `data/portfolio.json`. When the page loads, JavaScript fetches that file and builds every section in the DOM, so `index.html` only holds the empty page structure.

## Technologies
- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (custom properties, Flexbox, CSS Grid, media queries)
- Vanilla JavaScript (`fetch()`, `async/await`, DOM manipulation, `IntersectionObserver`)
- JSON (static content file)
- GitHub Pages (hosting)

## Features
- **JSON-driven content**: hero, about, skills, projects, education, contact, and footer are all rendered from `data/portfolio.json`.
- **Loading and error states**: a loading message shows while the JSON is fetched, and a readable error message appears if it fails to load.
- **Mobile menu**: the navigation collapses into a toggle button on small screens.
- **Project filter**: filter buttons are generated from each project's `category`, so a new category gets its own button automatically.
- **Active navigation link**: the nav link for the section on screen is highlighted while scrolling.
- **Back-to-top button**: appears after scrolling down and smoothly returns to the top.
- **Responsive layout**: works on desktop, tablet (≤768px), and mobile (≤500px) with no horizontal scrolling.
- **Accessibility**: visible keyboard focus styles, descriptive alt text, real buttons and links, and good color contrast.

## Folder Structure
```
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    └── project1.jpg … project6.jpg
```

## How It Works
1. `js/script.js` calls `fetch("data/portfolio.json")`.
2. It checks `response.ok`, then parses the data with `response.json()`.
3. Each render function loops over its array (`skills`, `projects`, `education`, `socialLinks`) with `forEach`/`map` and builds the HTML.
4. Any error is caught with `try/catch` and shown on the page.

### Adding a new project
Add an object to the `projects` array in `data/portfolio.json` and refresh the page. No HTML or JavaScript changes are needed.
```json
{
    "title": "Project Name",
    "description": "What the project does.",
    "image": "images/project7.jpg",
    "imageAlt": "Preview image of the Project Name project",
    "technologies": ["HTML", "CSS", "JavaScript"],
    "category": "Web App",
    "link": "https://github.com/sharinaadem/project-name"
}
```

## Running Locally
The browser blocks `fetch()` on `file://` pages, so serve the folder with a local server:
```
python -m http.server 8000
```
Then open http://localhost:8000.

## Screenshots
| Desktop | Mobile |
|---------|--------|
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |

## To Do Before Submission
- [ ] Replace the placeholder images in `images/` with my profile photo and project screenshots (keep the same filenames).
- [ ] Check the Facebook and Instagram URLs in `data/portfolio.json`.
- [ ] Capture desktop and mobile screenshots from the live site and save them in `screenshots/`.
