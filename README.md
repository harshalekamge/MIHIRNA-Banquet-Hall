# Mihirna Banquet Hall — Website

A premium, multi-page website for **Mihirna Banquet Hall**, Weliweriya, Sri Lanka — an elegant venue for weddings, birthday parties, corporate events and family functions. Built by **One Billion Labs**.

- **Address:** #04/C, New Kandy Rd, Weliweriya 11063, Sri Lanka (Plus Code: 228G+H8 Weliweriya)
- **Phone:** 033 721 2062
- **Email:** info@mihirnabanquethall.com · events@mihirnabanquethall.com

---

## Table of contents

1. [Pages](#pages)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Run locally](#run-locally)
6. [Available scripts](#available-scripts)
7. [Editing content](#editing-content)
8. [Build and deploy](#build-and-deploy)
9. [Troubleshooting](#troubleshooting)

---

## Pages

| Route | Page | Content |
|---|---|---|
| `/#/` | Home | Hero with wedding décor, highlights, services overview, directions button (Google Maps) |
| `/#/about` | About | The venue's story and what makes it special |
| `/#/services` | Services | Weddings, birthday parties, corporate functions, family events, dine-in and takeaway |
| `/#/gallery` | Gallery | Photos of the hall and past events |
| `/#/reviews` | Reviews | Guest testimonials |
| `/#/accessibility` | Accessibility | Wheelchair access and other accessibility facilities |
| `/#/contact` | Contact | Address, phone, email, map and Plus Code |

The site uses `HashRouter`, so routes look like `/#/about` and work on any static host with no server rewrites.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript 5.8 |
| Routing | React Router 7 (`HashRouter`) |
| Styling | Tailwind CSS (loaded from CDN in `index.html`, custom theme in `tailwind.config`) |
| Icons | lucide-react |
| Fonts | Playfair Display (headings), Inter (body) from Google Fonts |
| Build tool | Vite 6 |

No backend and no API keys are needed.

## Project structure

```
MIHIRNA-Banquet-Hall/
├── index.html            # HTML shell, Tailwind CDN + theme, Google Fonts
├── index.tsx             # React entry point
├── App.tsx               # Router, Navbar, Footer, scroll-to-top
├── types.ts              # Shared TypeScript types
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── ServicesPage.tsx
│   ├── Gallery.tsx
│   ├── Reviews.tsx
│   ├── Accessibility.tsx
│   └── Contact.tsx
├── metadata.json         # App name and description
├── vite.config.ts        # Dev server on port 3000
├── tsconfig.json
└── package.json
```

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| [Node.js](https://nodejs.org) | 18 or newer (20 LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Git | any recent version | `git --version` |

An internet connection is needed while developing, because Tailwind and the fonts load from CDNs.

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/harshalekamge/MIHIRNA-Banquet-Hall.git
cd MIHIRNA-Banquet-Hall

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000**. The server also listens on your network, so you can test on a phone at `http://<your-computer-ip>:3000`.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the `dist/` build locally (http://localhost:4173) |

## Editing content

| What | Where |
|---|---|
| Hero text, highlights | `pages/Home.tsx` |
| Services list | `pages/ServicesPage.tsx` |
| Gallery images | `pages/Gallery.tsx` (image URLs) |
| Reviews | `pages/Reviews.tsx` |
| Address, phone, email, map | `pages/Contact.tsx` and `components/Footer.tsx` |
| Colours and fonts | the `tailwind.config` script in `index.html` |
| Browser tab title / meta | `index.html` |

## Build and deploy

```bash
npm run build      # creates dist/
npm run preview    # test the build at http://localhost:4173
```

`dist/` is a plain static site. Deploy it to any static host:

- **Vercel / Netlify:** import the repo, framework preset **Vite**, build command `npm run build`, output directory `dist`.
- **Firebase Hosting:**

  ```bash
  npm install -g firebase-tools
  firebase login
  firebase init hosting     # public directory: dist, single-page app: Yes
  npm run build && firebase deploy
  ```

## Troubleshooting

| Problem | Fix |
|---|---|
| Page has no styling | Tailwind loads from a CDN — check your internet connection |
| `Port 3000 is already in use` | `npm run dev -- --port 3001` |
| Refreshing a page gives 404 on the host | Shouldn't happen with `HashRouter`; make sure URLs include `/#/` |
| `npm install` fails | Use Node.js 18+; delete `node_modules` and `package-lock.json` and reinstall |

---

Website by One Billion Labs · © Mihirna Banquet Hall
