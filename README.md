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

Every push to `main` reserves a Git tag named `v1.0.<workflow-run-number>` and publishes the image under that version and `sha-<commit-sha>`. Find the version in the successful GitHub Actions run summary. Publishing does not deploy the image: update the image tag in `homelab-k8s` and commit that change separately.

The workflow needs permission to create Git tags. It reserves the Git tag before building, so a failed run can leave a tag without a corresponding image. Only deploy versions from successful runs. Re-running the same workflow run will fail if its tag was already reserved; instead, start a new run from `main` using **Actions > Build and publish > Run workflow** to get a new version. Run numbers can have gaps and are independent of `package.json`.

Manually pushing a `v*` Git tag still publishes that tag as an image version. Avoid reusing version tags: Docker Hub tags can otherwise be overwritten.

## Deployment plan

1. Build the app in a container build stage and serve `dist/` from a non-root static web server.
2. Publish a versioned image, then add a separate workload, DNS entry, and Cloudflare Tunnel route in the homelab GitOps repository.
3. Configure Cloudflare Access before exposing the route if access should be restricted.
4. Verify QR generation, logo upload, and both download formats from the deployed site.
