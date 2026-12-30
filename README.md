<p align="center">
  <img src="./assets/banner.jpg" alt="PeerDrop — Direct File Sharing" width="100%" />
</p>

<h1 align="center">PeerDrop — Direct File Sharing</h1>

<p align="center">
  Send files, folders, and text directly between devices over encrypted private channels with zero cloud storage.<br />
  <sub>Created by <strong>Swarnayu AI</strong></sub>
</p>

---

## Features

- **Direct Device-to-Device Transfers** — Streams data directly from sender memory to receiver memory without uploading files to cloud servers or intermediate disks.
- **QuickShare (6-Digit Pairing Code)** — Generate a temporary 6-digit code (with a 5-minute expiration timer) on one device and enter it on another to connect instantly.
- **Direct Mesh Mode** — Pair devices directly using persistent session IDs with a live Mesh Session Ledger.
- **QR Code Pairing** — Generate a scannable QR code on-screen for one-tap mobile pairing.
- **Files, Folders & Text** — Send individual files, nested folder trees, or plain text snippets with batch ZIP download support for received items.
- **Receiver Consent Prompt** — Preview incoming file names, types, and total size before choosing to accept or decline.
- **64 KB Flow-Controlled Streaming** — Chunks payloads smoothly with backpressure monitoring to handle large files reliably in the browser.
- **Live Transfer Analytics** — Real-time throughput visualization, transfer progress, and live connection latency readout.
- **Full-Window Drag & Drop** — Drop files or folders anywhere onto the workspace to stage them immediately.
- **Mobile-Ready Experience** — Single-viewport responsive landing page with slide-out sheet menu and a touch-friendly bottom navigation dock inside the workspace.
- **Preferences & Notifications** — Custom device display name, toggleable audio feedback cues, optional background browser notifications, and light/dark theme switching.
- **Security & iOS Safeguards** — Automatic HTTP-to-HTTPS redirection on live hosts, safe storage access fallbacks, and strict referrer/security headers.

---

## Project Structure

```text
├── index.html                  # Single-viewport video landing page
├── styles.css                  # Landing page styles and animations
├── main.js                     # Mobile menu, active nav, stat count-ups, video playback
├── assets/
│   ├── banner.jpg              # README hero banner
│   └── logo.webp               # Brand icon
├── fonts/GeistPixel-Circle.woff2
├── public/
│   ├── app.html                # Full PeerDrop transfer workspace
│   ├── assets/logo.webp        # Workspace brand icon
│   ├── fonts/GeistPixel-Circle.woff2
│   └── robots.txt
├── metadata.json               # App title and description
├── vercel.json                 # Deployment build config and security headers
└── package.json                # Dev, build, preview, and lint scripts
```

---

## Getting Started

### Prerequisites

- Node.js 18+

### Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Build & Preview

```bash
npm run build
npm run preview
```

### Type Check

```bash
npm run lint
```

---

## Direct Workspace URL Parameters

Opening the root URL with any of the following parameters redirects straight into the transfer workspace (`app.html`):

| Parameter | Purpose |
| :--- | :--- |
| `?code=123456` | Auto-pair with an active QuickShare 6-digit code |
| `?peer=<id>` | Auto-pair with a Direct Mesh device ID |
| `?mode=quickshare` | Open directly in QuickShare mode |
| `?mode=directmesh` | Open directly in Direct Mesh mode |
| `?guide=1` | Open the **How PeerDrop Works** guide modal |

---

## Deployment

Configured for static hosting via `vercel.json` (`buildCommand`: `npm run build`, `outputDirectory`: `dist`) with HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` headers.

---

## Credits

Made by **Swarnayu AI**.
