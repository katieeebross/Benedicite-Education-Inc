# Benedicite Education — The BE Learning Mosaic Website

A warm, tactile, story-driven digital experience built for **Benedicite Education** (725 Wall Street, Wentzville, MO). Designed around the **BE Learning Mosaic** visual identity and pedagogical framework.

## Tech Stack
- **React 18 + Vite**
- **Tailwind CSS** (custom BE Mosaic palette: Warm Parchment, Deep Ocean Blue, Botanical Teal, Watercolor Mist, and Warm Gold)
- **Lucide Icons + Custom Hand-Drawn SVG Botanicals & Interactive Mosaic Heart**

## Quick Local Setup
```bash
npm install
npm run dev
```

## Deploying to Render via GitHub
1. Push this repository to a new GitHub repo (`benedicite-education`).
2. In your [Render Dashboard](https://dashboard.render.com/), click **New +** → **Static Site** (or **Blueprint** to use `render.yaml`).
3. Connect your GitHub repository.
4. Set:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **Create Static Site**. Every `git push` to `main` will automatically rebuild and deploy.

## Updating School Content
All copy, programs, tuition details, FAQs, calendar events, and Learning Maps live in `src/data/mosaicData.js` for effortless staff updates.
