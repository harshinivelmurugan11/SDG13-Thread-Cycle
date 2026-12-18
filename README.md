# ThreadCycle

**Give old clothes a new purpose · SDG 13 (Climate Action)**

ThreadCycle is a web prototype that helps people keep discarded textiles in use longer by guiding each garment to its next best step: **Donate**, **Swap**, **Repair**, **Upcycle**, or **Recycle**.

## Features

- **Photo-Based Listing**: Upload an optional photo (resized locally in the browser) along with garment type, condition, fabric, usable size, and area.
- **Rule-Based Next-Step Guide**: Recommends whether to donate, swap, repair, upcycle, or recycle with clear, actionable steps.
- **Local Partner Discovery**: Connects users to nearby charities, swap circles, tailors, upcycling makers, and textile collection points.
- **Community Exchange**: Browse and filter shared listings from community members and request items.
- **Upcycle Idea Library**: Beginner-friendly DIY project ideas for old T-shirts, jeans, sarees, sweaters, and fabric scraps.
- **Impact Dashboard**: Tracks items listed, completed reuse/upcycling outcomes, and breakdowns by action type using `localStorage`.

## Project Structure

```text
.
├── index.html             # Application shell & asset links
├── assets/
│   └── favicon.svg        # App icon
├── css/
│   ├── variables.css      # Theme color tokens & dark-mode support
│   ├── base.css           # Reset, typography, header, navigation & layout
│   └── components.css     # Cards, buttons, tags, forms, dropzone & stats
├── js/
│   ├── data.js            # Tabs, categories, sample partners, ideas & seed listings
│   ├── storage.js         # Guarded localStorage persistence
│   ├── recommender.js     # Rule-based garment recommendation engine
│   ├── views.js           # HTML template renderers for each tab
│   └── app.js             # State management, photo resizing & event bindings
├── .gitignore
└── README.md
```

## Getting Started

No build step or package installation is required—the app uses vanilla HTML, CSS, and JavaScript.

1. **Open directly**: Double-click `index.html` to open it in any modern web browser.
2. **Or run a local server**:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to your GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your `main` branch and `/ (root)` folder, and click **Save**.

## Privacy Note

In this prototype, uploaded photos and selected areas are stored locally on your device via `localStorage` and are not sent to any external server.

## Team

**Team Name:** SPIDEYZZ01  
**Team Leader:** Harshini V  
**Team Members:** Varshini J, Thabin, Irfan, Sugavaneshwaran
