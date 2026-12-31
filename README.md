# Shoreline District — Public ER:LC Community Portal

A responsive public-facing portal for the Shoreline District Emergency Response: Liberty County roleplay community. Built with plain HTML, CSS and JavaScript for free GitHub Pages hosting.

## Public sections

- Overview and community information
- Community information and announcements (division details are maintained in Discord)
- Roleplay sessions and scheduling information
- Application instructions
- Community announcements
- Community resources and department guide index
- Community standards and server rules
- Staff and community information

## Interface

The portal uses a dark navy, metallic and cyan visual system with responsive layouts, layered surfaces, refined typography, keyboard-visible focus states, reduced-motion support, and a collapsible desktop navigation rail. On smaller screens, navigation becomes a dismissible slide-out drawer. Search supports finding portal sections.

## Run locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.
4. The project site URL is:

   `https://shorelinedistrict.github.io/shoreline-district-dashboard/`

## Public-site behavior

- No login, account creation or Discord OAuth is required.
- This is a static public information portal; it does not submit or store applications.
- Mass-hiring roles and application instructions are published in the official Discord. Live session schedules, staff assignments and official policies should also be confirmed there.
- Official Shoreline District Discord: https://discord.gg/c3Ujsnmeg9.
- Vehicle gallery illustrations are interface previews, not photographs of confirmed in-game fleet designs.
- No private member records or staff-only information are displayed.

## Project files

- `index.html` — page content and structure
- `styles.49f1b92ce254.min.css` — production responsive visual system and layout
- `app.js` — application entry point and feature initialization
- `navigation.js` — URL routing, page state and active navigation
- `search.js` — indexed portal search
- `ui.js` — toast notifications, navigation controls and shared UI helpers
- `portal-controls.css` — isolated search and navigation-control styling
- `styles.49f1b92ce254.min.css` — primary production visual system

© 2026 Shoreline District Roleplay. Independent community portal; not an official Roblox or ER:LC website.


## Frontend architecture

The dashboard uses native browser ES modules and has no framework or runtime dependency. The HTML loads `app.js` as a module; that entry point composes focused modules for routing, search and shared UI behavior. Keep feature logic in its matching module rather than adding unrelated behavior to the entry point. The browser loads these files directly from GitHub Pages.
