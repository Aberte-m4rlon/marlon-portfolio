import { metric } from '@vercel/functions';

const PORTFOLIO_MD = `# Marlon Jr. Aberte — Junior Software Developer & Full-Stack Web Developer

- **Location:** Bulalacao, Oriental Mindoro, Philippines
- **Education:** BS Information Technology (Aug 2023 – Present), Mindoro State University – Bongabong Campus
- **Email:** abertemarlonjr@gmail.com
- **GitHub:** https://github.com/Aberte-m4rlon
- **LinkedIn:** https://www.linkedin.com/in/marlon-jr-aberte-b54305428
- **Portfolio:** https://marlon-portfolio-gamma-mauve.vercel.app

## When to Use / Purpose
Use this portfolio to inspect Marlon Jr. Aberte's production web systems, civic tech platforms, applied computer vision prototypes, verified credentials, and view-only resume. No file downloads are exposed from this portfolio.

## Shipped Systems
1. **ALPASFARM** (https://alpasfarm.online/) — Lead Developer. Production smart livestock platform built with Laravel 10, MySQL, React/TypeScript PWA, Roboflow / YOLO computer vision, Tapo RTSP gate counting, QR ear-tag scanning, linear regression weight forecasting, Cloudflare & Google OAuth. Empirically validated: ISO/IEC 25010 **3.53 / 4.00**, UTAUT **3.63 / 4.00**.
2. **Pamasahe Tracker (PamTrack)** (https://pamtrack-rouge.vercel.app) — React 18, TypeScript, Tailwind CSS, Leaflet, OSRM routing, Supabase PostgreSQL (15 LGUs of Oriental Mindoro).
3. **BPLO Permit & Review Portal** (https://bplo-0.vercel.app) — Municipality of Bongabong Laravel 10 & PHP 8.3 automated business permit application, tracking, and QR verification portal.
4. **Barangay Operations System (BORS)** (https://barangay-sage.vercel.app) — Node.js, Express, Handlebars, Socket.IO, WebRTC, Sequelize.
5. **QuickStay** (https://quickstay-liart.vercel.app) — Verified boarding houses marketplace across Oriental & Occidental Mindoro built with Laravel, Blade, PostgreSQL/Supabase.
6. **Lumi & Friends — Play & Learn Studio** (https://games-chi-sable.vercel.app) — 9-module interactive early-learning studio with daily quests & XP built with React, TypeScript, Vite, Supabase.

## Verified Technical Stack
- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite, Leaflet, Chart.js
- **Backend:** Laravel 10, PHP 8.3, Node.js, Express, MySQL, PostgreSQL, Supabase
- **AI & Realtime:** Roboflow, YOLO / ONNX, Socket.IO, WebRTC, OSRM
`;

export default function handler(req, res) {
  const isNotFound = req.query?.notfound === '1';
  res.setHeader('Vary', 'Accept');

  if (isNotFound) {
    metric('agent.requests', 1, { route: 'not_found' });
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    return res.status(404).send(
      `# 404 — Page Not Found\n\nThe requested path \`${req.url || ''}\` does not exist on Marlon Jr. Aberte's portfolio.\n\nSee [Portfolio Home](https://marlon-portfolio-gamma-mauve.vercel.app/), [llms.txt](https://marlon-portfolio-gamma-mauve.vercel.app/llms.txt), or [sitemap.xml](https://marlon-portfolio-gamma-mauve.vercel.app/sitemap.xml).\n`
    );
  }

  metric('agent.requests', 1, { route: 'markdown_home' });
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  return res.status(200).send(PORTFOLIO_MD);
}
