# Future Design Interior

A mobile-first interior design portfolio and WhatsApp enquiry website. The source includes the project photos, the gallery, and the portrait and landscape walkthroughs.

## Run locally

Use Node.js 20.19+ in the 20.x series, or Node.js 22.12 or newer. Open a terminal in this folder and run:

```bash
npm ci
npm run dev
```

Open the local URL that Vite prints, usually http://localhost:5173.

## Edit the website

| File or folder | What to change |
| --- | --- |
| `src/App.jsx` | Page sections, homepage text, and the enquiry form |
| `src/components.jsx` | Navigation, gallery, comparison slider, and video player |
| `src/content.js` | Services, project descriptions, and business contact details |
| `src/styles.css` | Layout, colours, typography, and mobile styling |
| `public/media/` | Project photos and videos |
| `index.html` | Browser title and search preview metadata |

To override the WhatsApp number or add Instagram, create a `.env.local` file beside `package.json` and set the values:

```dotenv
VITE_WHATSAPP_NUMBER=918247429740
VITE_INSTAGRAM_URL=
```

Use the WhatsApp number with its country code. The enquiry form opens a prefilled WhatsApp message for the visitor to review and send. The site requires no backend, database, or API key.

## Production build

```bash
npm run build
```

The deployable static site is written to `dist/`. Use `npm run preview` to test that build locally.
