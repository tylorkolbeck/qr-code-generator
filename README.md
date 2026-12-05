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

## Publishing versions

Pushes to `main` build and publish an image tagged `sha-<commit-sha>`. To publish a readable version, create and push a Git tag such as `v1.0.0` on the intended commit:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Wait for the GitHub Actions build to succeed before using `v1.0.0` as the Docker Hub image tag. The tagged commit must contain the publishing workflow with tag support; normally, tag a commit already merged to `main`. Publishing does not deploy the image: update the image tag in `homelab-k8s` and commit that change separately.

Use a new Git tag for each version rather than moving an existing tag. The Git tag controls the Docker image version independently of the version in `package.json`.

## Deployment plan

1. Build the app in a container build stage and serve `dist/` from a non-root static web server.
2. Publish a versioned image, then add a separate workload, DNS entry, and Cloudflare Tunnel route in the homelab GitOps repository.
3. Configure Cloudflare Access before exposing the route if access should be restricted.
4. Verify QR generation, logo upload, and both download formats from the deployed site.
