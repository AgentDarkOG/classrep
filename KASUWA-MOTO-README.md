# Kasuwa Moto Marketplace

A motorcycle-focused catalogue website for discovering motorcycles, parts, riding gear, repair services, and rider-learning listings.

> **Project status:** Development handoff. The repository contains the storefront, catalogue pages, owner editor, API handlers, Vercel Blob storage integration, and deployment configuration. A successful local build does not prove that the deployed production site or every hosted workflow is working.

## What the application currently includes

- **Storefront:** `marketplace.html` is copied to `dist/index.html` during the build, so it serves as the site homepage.
- **Public catalogue:** `listings.html` loads listing data from `/api/listings`.
- **Owner workspace:** `manage.html` is served through the protected `/manage` route.
- **Catalogue API:** `api/listings.mjs` exposes read-only public catalogue access. `api/manage.mjs` handles authenticated owner access and listing changes.
- **Storage:** `lib/catalogue-store.mjs` stores listing records and listing photos in Vercel Blob.
- **Static pages:** privacy, cookies, refund policy, terms, and custom 404 pages are included.
- **Media:** the two `*-faststart.mp4` files are used as homepage background video assets.

## Technology

- HTML, CSS, and browser JavaScript
- Node.js 24.x for the build and Vercel Functions
- Vercel for hosting and serverless API routes
- Vercel Blob for persistent catalogue records and public listing photos

The runtime dependency declared by the project is `@vercel/blob`. See `package.json` and `package-lock.json` for the exact dependency declaration and lockfile.

## Run locally

1. Install Node.js 24.x.
2. Clone or download this repository.
3. From the repository root, install dependencies:

   ```bash
   npm install
   ```

4. Build the static output:

   ```bash
   npm run build
   ```

5. The generated site files will be in `dist/`.

The build script copies the public storefront and static assets into `dist/`. It does not start a local API server or configure Vercel Blob credentials. The owner and catalogue API workflows therefore need a properly configured Vercel environment for end-to-end testing.

## Vercel deployment

The repository includes `vercel.json`, which specifies:

- Build command: `npm run build`
- Output directory: `dist`
- Rewrites for `/manage` and `/manage.html`
- Function configuration for `api/manage.mjs` and `api/listings.mjs`

General deployment sequence:

```bash
npm install
npm run build
vercel deploy --prod
```

Review [VERCEL_SETUP.md](VERCEL_SETUP.md) before deploying. It contains the project's storage and owner-access setup instructions.

### Required hosted configuration

- Connect a **public** Vercel Blob store to the Vercel project for the Production environment. Preview can also be connected if owner workflows are to be tested there.
- Configure `OWNER_USERNAME` in Vercel Project Environment Variables.
- Configure `OWNER_PASSWORD` with a strong password of at least 16 characters.
- Redeploy after changing environment variables.
- Keep the Production storefront publicly accessible. Configure Vercel deployment protection so it does not unintentionally block shoppers from the Production domain.

Do not commit environment files, passwords, Blob tokens, or other credentials to GitHub. Use Vercel's environment-variable settings.

## Routes

| Route | Purpose |
|---|---|
| `/` | Built storefront homepage |
| `/marketplace.html` | Storefront page |
| `/listings.html` | Public catalogue |
| `/api/listings` | Public catalogue API |
| `/manage` | Owner editor, protected by HTTP Basic Authentication |
| `/manage?api=listings` | Authenticated owner catalogue API |

## Listing categories

The storage layer currently accepts these categories:

- Motorcycles
- Parts
- Riding gear
- Repair service
- Rider learning

Listing details include a name, category, whole-number price, description, and optional image. Motorcycle listings require a photo. Uploaded images are restricted to JPG or WebP and a maximum size of 2 MB.

## Current limitations and verification still required

- This is a **catalogue**, not a checkout or transaction platform. It does not process payments, orders, delivery, or repair bookings.
- The handoff notes state that the connected Blob store was empty at the time of handoff; verify the current Vercel project state before launch.
- The Blob-backed API needs end-to-end testing on a configured Vercel deployment, including public catalogue reads and authenticated create/remove operations.
- Verify owner authentication and deployment protection on the intended Production domain.
- Verify mobile layout, navigation, video loading, legal-page links, and the custom 404 page on the deployed site.
- Do not advertise the application as production-ready until these checks pass.

## Repository map

- `marketplace.html` — storefront source
- `listings.html` — public catalogue page
- `manage.html` — owner interface
- `api/` — Vercel API handlers
- `lib/catalogue-store.mjs` — Blob-backed catalogue operations
- `build.mjs` — static build script
- `vercel.json` — Vercel routing and build configuration
- `VERCEL_SETUP.md` — hosting and environment setup
- `MARKETPLACE_TRANSFER_README.md` — original project handoff notes

---

Maintained as part of the AGENT DARK software engineering portfolio.
