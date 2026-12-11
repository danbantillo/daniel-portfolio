# Daniel.dev — Personal Portfolio
 
A responsive personal portfolio website built with HTML, CSS and JavaScript for **IT 110: Web Systems and Technologies** (Caraga State University).
 
**Live site:** https://daniel-portfolio-eight-psi.vercel.app/#about
 
## Sections
 
Home · About · Education · Skills · Projects · Experience & Activities · Achievements · Certificates · Contact
 
## Features
 
- Responsive layout for phone, tablet and desktop; below 1024 px the nav becomes a slide-in drawer menu with a highlighted current page
- Loading screen and typing animation in the hero section
- Page background and accent colors that change smoothly from section to section
- Active navigation link that follows the section you are viewing
- Auto-scrolling skills marquee
- Certificate viewer (lightbox) with keyboard and button navigation
- Education and Experience timelines that run vertically on mobile and horizontally on desktop
 
## Technologies
 
| Technology | Used for |
| --- | --- |
| HTML5 | Page structure (`nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | Custom components, animations, Grid and Flexbox layouts |
| Tailwind CSS (CDN) | Utility classes for spacing, typography and breakpoints |
| JavaScript (vanilla) | Loader, typing effect, section transitions, menu, lightbox |
| Google Fonts / Material Symbols | Geist font and icons |
| Devicon (CDN) | Language logos in the skills marquee |
| Git, GitHub, Vercel | Version control and hosting |
 
## Project structure
 
```
portfolio/
├── index.html            page structure and content
├── css/
│   └── style.css         custom styles and animations
├── js/
│   ├── tailwind.config.js  Tailwind theme (colors, fonts, spacing)
│   └── script.js           all page behavior
├── images/
│   ├── dan.png           profile photo
│   ├── HTML.jpg          certificate
│   ├── CSS.png           certificate
│   └── JS.png            certificate
├── README.md
└── .gitignore
```
 
## Run locally
 
No build step is needed. Open `index.html` in a browser, or serve the folder:
 
```bash
python -m http.server 8000
# then open http://localhost:8000
```
 
An internet connection is required because Tailwind, fonts and icons load from CDNs.
 
## Deploy
 
1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) with GitHub and import the repository.
3. Leave the build settings empty (it is a static site) and click **Deploy**.
 
Every push to `main` redeploys the site automatically.
 
## Author
 
Daniel — BSIT student, Caraga State University, Butuan City, Philippines.
 