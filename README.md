# Vado

Vado is a web accessibility auditing platform. You paste a URL, a real browser audits it while you watch, and you can inspect every failing element.

**Live demo:** https://vado.abdell.dev

The demo is a read-only copy of the dashboard with fictional sites and sample data. It runs entirely in your browser: there is no server behind it, and no change you make is saved.

![A scan runs live, then a failing image is inspected](assets/demo.gif)

| Light | Dark |
| --- | --- |
| ![Scan results, light theme](assets/results-light.png) | ![Scan results, dark theme](assets/results-dark.png) |

## What it does

- Scans a page, follows links, reads a sitemap or takes a list of URLs, and shows progress per page as it happens.
- Runs headless Chromium with axe-core against WCAG 2.0, 2.1 and 2.2 levels A and AA, plus best practices.
- Keeps every scan as a numbered revision of its project and shows what each revision resolved and added against the previous one.
- Works in organisations and projects, with Admin, Auditor and Viewer roles checked on every API route and on the live socket.
- Adds security, SEO, technology and structure checks to the same report, and exports results.
- Audits pages that bot protection blocks, through a Chrome extension (see [Extension](#extension)).

## Stack

- Nx monorepo with TypeScript on Node.js 22.
- API and worker: NestJS, BullMQ on Redis, Puppeteer and axe-core, Socket.IO.
- Data: PostgreSQL with Prisma.
- Dashboard: Angular with Signals, Angular CDK and Tailwind CSS.
- Tests: Jest, Testcontainers and Playwright.
- Delivery: Docker Compose and GitHub Actions.

## Architecture

The API never runs a browser. It queues each scan in Redis with BullMQ, and a separate worker process picks the job up, drives headless Chromium with axe-core and writes the results to PostgreSQL. Progress comes back to the API through BullMQ's event stream, and the API pushes it to the dashboard over WebSockets. The dashboard is served by nginx, which also proxies `/api` and the socket.

## Extension

Some sites answer the worker's headless browser with bot protection, so their pages fail with `BOT_PROTECTION`. A Chrome extension (Manifest V3, with an Angular side panel) audits those pages in your own browser, where you can pass the challenge, and sends the result to the same scan, where the dashboard shows it as "Audited in the browser".

The extension only audits when you press the button. It never navigates, follows links or audits on its own. It needs the Admin or Auditor role, and Chrome asks you to allow it on a project's site the first time you open a page from that project.

## Source code

The source code is private; it is available on request. You can reach me through [abdell.dev](https://abdell.dev).
