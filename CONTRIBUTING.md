# Contributing to ThreadCycle

Thank you for helping improve **ThreadCycle**! Because this project is a zero-build static web app, contributing is straightforward.

## How to Add Sample Data

- **Local Partners**: Add entries to `PARTNERS` in `js/data.js` using `{ n: "Name", t: "donate|swap|repair|upcycle|recycle", a: "Area", c: "Short description" }`. If you introduce a new neighborhood, also add it to `AREAS`.
- **Upcycle Ideas**: Add entries to `IDEAS` in `js/data.js` using `{ g: "Group", e: "Emoji", t: "Project title", l: "Easy|Medium", s: ["Step 1", "Step 2", "Step 3"] }`.

## Code Guidelines

1. Keep the app working without a bundler or build step (test by opening `index.html` directly and via a local HTTP server).
2. Always pass user-provided text through `escapeHtml()` in `js/views.js` before inserting HTML strings.
3. Keep styles organized across `css/variables.css` (tokens), `css/base.css` (layout), and `css/components.css` (UI elements).
4. Avoid introducing external tracking or unconsented location/network calls.

## Pull Request Checklist

- [ ] Tested all five tabs (`List item`, `Community`, `Find partners`, `Upcycle ideas`, `My impact`)
- [ ] Verified both light and dark modes
- [ ] Updated `README.md` or `docs/DOCUMENTATION.md` if behavior or structure changed
