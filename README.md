# Demand Automation website (homepage phase)

React 18 + Vite 6, JavaScript/JSX, plain CSS with design tokens. No backend.

```bash
npm install
npm run dev            # open the URL Vite prints; shows unconfirmed content with "To confirm" markers
npm run build          # production build in dist/ (unconfirmed content hidden)
npm run build:review   # production build that still shows the markers, for client review
npm run preview        # serve dist/
npm run images         # recompress photos from assets-src/photos into public/images
npm run brand          # regenerate logo, favicon and social image files from assets-src/logos
```

## Where things live

- `src/content/site.js`: all homepage copy, contact details and confirmation flags
- `src/content/images.js`: photo registry (marks temporary stock photos)
- `src/styles/tokens.css`: locked brand palette, type scale, spacing, motion
- `src/components/`: one component and stylesheet per section
- `index.html`, `privacy-policy/`, `terms-of-use/`, `404.html`: page entries with static SEO tags

Before launch, work through **CONTENT-CHECKLIST.md**. For current status and the pending-work list, see **PROJECT-STATUS.md**.
