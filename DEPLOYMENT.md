# GitHub Pages deployment

The public repository is `coding-ai-ui/MADA-cafe`. The workflow `.github/workflows/deploy-pages.yml` builds and deploys the storefront on pushes to `main`, and can be run manually.

## One-time repository setting

In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Then open **Actions → Deploy MADA to GitHub Pages → Run workflow** (or rerun the initial deployment).

The connected GitHub integration can push code but returned `403 Resource not accessible by integration` when asked to enable Pages. The repository owner must perform this one-time setting unless the integration is granted the required Pages/administration permissions. No token needs to be pasted into chat.

The deployment's actual public URL appears in the successful workflow's `github-pages` environment and in **Settings → Pages**. Do not treat a prepared workflow or a code push as proof that the site is live.

## Build the Pages variant locally

```bash
VITE_ROUTER_MODE=hash npm run build -- --base=/MADA-cafe/
npm run preview -- --host 0.0.0.0 --port 3001 --strictPort
```

Open `/MADA-cafe/` on the preview server. This variant uses hash routing so shop/product/detail links reload correctly on GitHub's static hosting without server rewrites. Vite prefixes assets with the repository path. Normal `npm run dev` retains browser-history routing at `/`.

All illustrative-data and demo-checkout disclosures remain on the public site. There is no payment or order backend, and no secrets are included in the deployment.
