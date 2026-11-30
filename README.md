# Portfolio Website

Personal portfolio of **Joaquin Andres D. Rodriguez**: AI engineer focused on NLP and machine learning, and a cum laude B.S. Computer Science graduate of De La Salle University (2026).

**Live site:** https://joaquinrodriguezph.github.io/Portfolio-Website/

## Tech

Plain HTML, CSS and JavaScript with no build step. Styling uses the Tailwind CSS Play CDN (pinned to v3.4.17) and the Inter font from Google Fonts. The site is hosted on GitHub Pages from the repository root.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and content: Hero, About, Education, Experience, Projects, Skills, Contact |
| `scripts.js` | Project data and card rendering, mobile menu, scroll animations |
| `resume.pdf` | Public resume for the "Download Resume" button (a redacted copy with no home address or phone number) |
| `*.png`, `*.jpg`, `*.gif` | Profile photo and project preview images |
| `_source/` | Private source files such as the full resume. Git ignores this folder. |

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```sh
npx serve .
```

## Add a project

Add an object to the `projects` array in `scripts.js`. Cards render in array order, so put new entries at the top of their category to keep it newest first.

```js
{
    title: "Project Name",
    date: "Month Year",              // optional
    description: "One or two sentences.",
    tags: ["Python", "PyTorch"],
    link: "https://github.com/...",
    category: "ai",                  // "ai", "personal", or "school"
    image: "project-name.png"        // file in the repo root, or "" for no image
}
```

If an image file is missing, the card shows a gray "Preview coming soon" image. Keep images around 1200 px wide or smaller.
