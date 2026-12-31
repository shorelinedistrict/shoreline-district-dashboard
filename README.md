# Shoreline District Dashboard

A responsive, premium-style community portal for the **Shoreline District** ER:LC roleplay server. Built with plain HTML, CSS, and JavaScript for free GitHub Pages hosting.

## Features
- Responsive navigation and mobile sidebar.
- Overview page with community status, quick links, and district updates.
- Department directory: Law Enforcement, Fire & Rescue, EMS, and Civilian Operations.
- Roleplay session information and application instructions.
- Announcements, starter community rules, and staff directory placeholder.
- PBR-inspired visual treatment using layered glass, brushed-metal gradients, machined borders, specular highlights, and subtle grid detailing.
- No build process, paid hosting, or package installation required.

## Run locally
Open `index.html` in a browser, or run:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Select **Deploy from a branch**.
3. Choose **main** and **/(root)**, then save.
4. The expected site address is `https://masonfreitasdev.github.io/shoreline-district-dashboard/`.

## Important
This is currently a public informational front end. It does not authenticate Discord users, access ER:LC live data, process applications, or perform moderation actions. The portal intentionally avoids displaying invented live server data.

A real staff dashboard requires a trusted backend for Discord OAuth2, server-side permission checks, secure storage, audit logging, and validated API endpoints. **Never place a Discord bot token, client secret, session secret, or other credentials in browser JavaScript or a public GitHub repository.**

## Files
- `index.html` — portal pages and content
- `assets/css/style.css` — responsive design system
- `assets/js/app.js` — page navigation and mobile menu

© 2026 Shoreline District Roleplay.