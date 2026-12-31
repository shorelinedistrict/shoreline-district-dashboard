# Shoreline District — Public Community Dashboard

A responsive, public-facing portal for the **Shoreline District** ER:LC roleplay community. Built with plain HTML, CSS and JavaScript for free GitHub Pages hosting.

## Public pages

- **Overview** — community introduction, quick links and general information.
- **Departments** — Law Enforcement, Sheriff's Office, Fire & Rescue, EMS, Communications and Civilian Operations.
- **Roleplay sessions** — schedule information and session notices.
- **Applications** — instructions for applying through the official community process.
- **Announcements** — public community notices.
- **Vehicle gallery** — original interface illustrations ready to be replaced with approved in-game screenshots.
- **Resources** — index for department SOPs, handbooks and guides.
- **Community** — member participation and support information.
- **Server rules** — starter community standards.
- **Staff team** — staff directory placeholder until names and roles are confirmed.

## Design

The interface uses a dark navy and graphite palette with PBR-inspired visual treatments: brushed-metal gradients, layered glass, machined edges, subtle grain, carbon-like surfaces, specular highlights, cyan accent lighting, and responsive motion. It is a CSS/SVG web interface, not a real-time 3D renderer.

## Run locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select the `main` branch and `/(root)`, then save.
4. GitHub Pages will publish the public site at:

   `https://masonfreitasdev.github.io/shoreline-district-dashboard/`

## Public-site behavior

- No login, Discord OAuth, account creation or sign-in is required.
- The portal does not expose private member records or staff-only information.
- Applications, session announcements, current openings and official documents should be linked only after the community publishes confirmed details.
- Gallery vehicle shapes are interface illustrations, not claims about finalized in-game fleet designs.
- No fake member counts, live player counts, activity metrics or online server status are presented.

## Connecting community information

For now, the portal is a static public website. Replace the placeholder Discord links with the official invite when ready, and add approved document links or screenshots to the relevant pages. A public site can display published information without a login; any future action that modifies Discord server data would need a separately secured bot integration.

## Project structure

- `index.html` — public pages and content
- `assets/css/style.css` — responsive design system and material styling
- `assets/js/app.js` — page navigation and mobile menu

© 2026 Shoreline District Roleplay.