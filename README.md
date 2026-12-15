# Daniel.dev — Personal Portfolio

A responsive personal portfolio website built with HTML, CSS and JavaScript for **IT 110: Web Systems and Technologies** (Caraga State University).

**Live site:** https://daniel-portfolio-eight-psi.vercel.app/#about

## Sections

Home · About · Education · Skills · Projects · Experience & Activities · Achievements · Certificates · Contact

## Features

- Responsive layout for phone, tablet and desktop; below 1024 px the nav becomes a slide-in drawer menu with a highlighted current page
- Brief loading screen and typing animation in the hero section
- Consistent navy background and blue accent theme throughout the page
- Active navigation link that follows the section you are viewing
- Auto-scrolling skills marquee
- Certificate viewer (lightbox) with keyboard and button navigation
- Education and Experience timelines that run vertically on mobile and horizontally on desktop
- Responsive WebP profile and certificate images; certificates load lazily and use higher-resolution images in the lightbox

## Technologies

| Technology | Used for |
| --- | --- |
| HTML5 | Page structure (`nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | Custom components, animations, Grid and Flexbox layouts |
| Tailwind CSS CLI | Prebuilt utility CSS in `css/tailwind.css` |
| JavaScript (vanilla) | Loader, typing effect, section reveal, menu, lightbox |
| Google Fonts / Material Symbols | Geist font and icons |
| Devicon (CDN) | Language logos in the skills marquee |
| Git, GitHub, Vercel | Version control and hosting |

## Project structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── tailwind.css       generated utility stylesheet; commit this file
│   └── tailwind.input.css Tailwind CLI input
├── js/
│   ├── tailwind.config.js Tailwind theme and content paths
│   └── script.js
├── images/                responsive WebP profile and certificate assets
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Run locally

The site is static; open `index.html` in a browser or serve the folder:

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

Commit the generated `css/tailwind.css` file with your changes. Viewing the site does not require Node.js or a build step.

## Rebuild Tailwind CSS

The Tailwind CLI, theme config, plugins, and build script are already configured. On a fresh checkout, use PowerShell in the repository root:

```powershell
npm ci
npm run build:css
```

For a new project starting without a package manifest, initialize it and install the pinned packages:

```powershell
npm init -y
npm install --save-dev tailwindcss@3.4.17 @tailwindcss/forms@0.5.10 @tailwindcss/container-queries@0.1.1
```

The input stylesheet is `css/tailwind.input.css`; `js/tailwind.config.js` scans `index.html` and `js/**/*.js`, preserves the custom theme, and loads the Forms and Container Queries plugins. The build script generates minified `css/tailwind.css`.

## Deploy

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) with GitHub and import the repository.
3. Leave the Vercel build command empty. Vercel serves the committed static files directly.

Every push to `main` redeploys the site automatically.

## Author

Daniel — BSIT student, Caraga State University, Butuan City, Philippines.
