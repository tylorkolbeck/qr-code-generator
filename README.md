# QR Code Generator

A browser-based QR code generator with styling, optional logos, and PNG/SVG downloads. QR generation and logo processing happen in the browser; it does not use the electronics inventory backend.

## Development

Requires Node.js 18.18 or newer.

```bash
npm ci
npm run dev
```

## Production build

```bash
npm ci
npm run build
```

The build produces `dist/index.html` with the app's JavaScript and CSS bundled into it. Serve `dist/` with any static HTTP server; no application backend, database, or persistent volume is required.

## Deployment plan

1. Build the app in a container build stage and serve `dist/` from a non-root static web server.
2. Publish a versioned image, then add a separate workload, DNS entry, and Cloudflare Tunnel route in the homelab GitOps repository.
3. Configure Cloudflare Access before exposing the route if access should be restricted.
4. Verify QR generation, logo upload, and both download formats from the deployed site.
