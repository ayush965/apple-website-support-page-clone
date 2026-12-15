# Apple Support — Front-End Clone

A clean, responsive, static front-end clone of [Official Apple Support](https://support.apple.com/), built with pure HTML5, CSS3, and vanilla JavaScript — zero external dependencies or build steps required.

## Features

- **Global Navigation Bar**: Sticky translucent Apple-style header with interactive mega-dropdown menus, search shortcut, and mobile drawer menu.
- **Hero Showcase**: Responsive CSS device lineup (`MacBook`, `iPad`, `iPhone`, `Apple Watch`, `AirPods`) with the **Apple Support** headline.
- **Product Support Grid**: Interactive tiles for `iPhone`, `Mac`, `iPad`, `Watch`, `Vision`, `AirPods`, and `TV`, opening quick troubleshooting modals.
- **Quick Action Cards**: Tiles for *Forgot Apple Account password*, *Apple Repair*, and *Billing and subscriptions*.
- **Live Topic Search**: Instant search filter with keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`), clear button, and popular topic pills.
- **Feature & Safety Sections**: *Apple Support on YouTube*, *Get Support*, *AppleCare+*, *My Support*, *Beware of counterfeit parts*, *Be aware of gift card scams*, and *Apple Service Programs*.
- **Responsive Footer**: Multi-column directory on desktop that collapses into accessible accordions on mobile screens.

## Project Structure

```text
apple-clone/
├── index.html      # Semantic HTML5 markup & inline SVG icons
├── styles.css      # Design tokens, layout grid, device art & responsive breakpoints
├── script.js       # Navigation flyouts, live search, modals & mobile accordions
├── .gitignore      # Common OS/editor ignores
└── README.md       # Project documentation
```

## Run Locally

Open `index.html` directly in any browser, or serve it with a local static server:

```bash
npx serve .
```

## Upload to GitHub & Deploy on GitHub Pages

1. Initialize Git and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Add Apple Support front-end clone"
   ```
2. Create a new repository on GitHub, then push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. To host it live for free, go to **Settings → Pages** in your GitHub repository, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
