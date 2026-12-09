# Elijah Lammi | Personal Portfolio

[Visit the live portfolio](https://el06-uk.github.io/) · [LinkedIn](https://www.linkedin.com/in/elijah-lammi-74633b312/) · [Résumé](resume.pdf)

A responsive professional portfolio presenting my education at Baylor University and my experience across business, technology, and law. Built as a university web development project using HTML, CSS, and JavaScript, and hosted on GitHub Pages.

## Portfolio overview

| Section | Content |
| --- | --- |
| Home | Professional introduction, headshot, accomplishment metrics, and résumé download |
| About | Personal background and the intersection of business, technology, and law |
| Education | Baylor University, academic honors, degree program, and relevant coursework |
| Experience | Consulting, student leadership, Mock Trial, and entrepreneurship |
| Projects | Hidden Adventures, Earthbound Trading Co., Rising Roll Gourmet Café, and the SPJST academic system proposal |
| Skills | Technical and professional capabilities, training, and interactive evidence links |
| Contact | LinkedIn and downloadable résumé |

The SPJST case study distinguishes my individual contributions from the team's work and presents conceptual storyboards and security recommendations, not an implemented production system.

## Features

- Responsive layouts for phone, tablet, and desktop screens.
- Sticky navigation, active-section highlighting, mobile menu, reading progress indicator, and a back-to-top control.
- Light and dark color themes, with the visitor's selection stored locally in the browser.
- Filterable experience cards, including an expanded Mock Trial gallery on larger screens.
- Expandable consulting and academic project case studies.
- Six illustrative SPJST storyboard screens and sixteen interactive skill tags.
- Photo galleries with captions and a keyboard-dismissible image viewer.
- Scroll-reveal animations, accomplishment counters, and reduced-motion support.
- Downloadable PDF résumé, custom favicon, and social-sharing metadata.

## Technology and architecture

- **HTML5:** semantic structure, native expandable details, and dialog elements.
- **CSS3:** custom properties, responsive media queries, Grid, Flexbox, and transitions.
- **Vanilla JavaScript:** menu, filters, themes, navigation, skill evidence, photo viewer, and scroll interactions.
- **GitHub Pages:** static hosting from the repository's main branch.
- **Typography:** Inter and Playfair Display via Google Fonts, with local system font fallbacks.

No framework, package installation, build step, backend, database, or API key is required. The theme preference is stored using browser local storage; the website does not require an account or submit visitor information through a form. Google Fonts are an external resource.

## Repository structure

```text
el06-uk.github.io/
├── index.html          # Portfolio structure, content, and metadata
├── style.css           # Themes, responsive layouts, and accessibility styling
├── script.js           # Client-side interactive functionality
├── images/             # Headshot and project/experience photographs
├── resume.pdf          # Downloadable résumé
├── favicon.svg         # Vector site icon
├── favicon.ico         # Compatible fallback icon
├── social-preview.png  # Social-sharing preview graphic
└── README.md           # Repository documentation
```

## Run locally

Clone the repository and start a local HTTP server:

```bash
git clone https://github.com/el06-uk/el06-uk.github.io.git
cd el06-uk.github.io
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000/) in a browser. Python 3 and Git are needed for these commands, but the website itself requires neither on GitHub Pages. Stop the server with Ctrl+C.

## Maintain the portfolio

| Update | Where to edit |
| --- | --- |
| Biography, education, experience, projects, and skills | `index.html` |
| Colors, typography, spacing, responsive layouts | `style.css` |
| Filters, theme toggle, animations, and interactive behavior | `script.js` |
| Photographs | `images/`; update image paths, dimensions, alternative text, and captions in HTML |
| Résumé | Replace `resume.pdf` while preserving the filename |
| Social preview | `social-preview.png` and corresponding metadata in the HTML head |

When adding a new interactive skill or experience category, ensure its target ID and filter value match the corresponding HTML elements. Keep image dimensions and descriptive alternative text current. Increment the CSS or JavaScript version query in the HTML after changing either file to help visitors receive updated assets.

Only publish project materials approved for public use. Do not upload private email correspondence, confidential client records, or real insurance member data. Keep illustrative data and proposed outcomes clearly labeled.

## Deployment

GitHub Pages publishes the static site at [el06-uk.github.io](https://el06-uk.github.io/). Commit changes to the main branch and check the [Actions tab](https://github.com/el06-uk/el06-uk.github.io/actions) for deployment status. After a successful deployment, verify the live page in a browser; a successful build alone does not establish that every interaction renders correctly.

## Accessibility and quality checks

The site includes descriptive photo alternative text, semantic landmarks and headings, keyboard focus indicators, a skip-to-content link, labeled controls, native dialog behavior, reduced-motion support, and browser zoom support.

The December 2026 source-code audit checked 23 selected color combinations against WCAG AA contrast thresholds and nine structural/syntax conditions. Those checks passed; they are not a certification of full WCAG compliance. The responsive CSS includes dedicated layouts for smaller screens, and the approved Law-filter layout retains side-by-side photographs above 600 CSS pixels.

### Regression checklist

Before publishing substantial changes, verify:

- Navigation and menu behavior at narrow and wide viewport sizes.
- Experience filters, including the Law layout and restoration of the All view.
- Case-study expansion and skill evidence links.
- Light/dark themes, readable text, keyboard focus, and reduced-motion settings.
- Photograph loading, captions, dialog opening/closing, and focus restoration.
- Reading progress, back-to-top behavior, résumé download, and LinkedIn link.
- No unintended horizontal overflow, broken anchors, or JavaScript console errors.

Full live-browser regression testing, manual screen-reader testing, and native mobile Safari verification remain recommended.

## About this project

Created for a Baylor University course assignment with AI-assisted development. The portfolio content reflects my academic and professional experience. All project descriptions distinguish proposed work from delivered results where appropriate.

© 2026 Elijah Lammi. Personal photographs and portfolio content are presented for professional review. Third-party names identify the organizations and projects discussed; their inclusion does not imply endorsement.
