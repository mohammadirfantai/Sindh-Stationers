# Sindh Stationers

## Development

- `npm run dev` starts the Next.js development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` checks the project.

## Search engine setup

- The canonical site URL is `https://sindhstationers.com/`.
- The Next.js Metadata API and JSON-LD are configured in `src/app/layout.jsx` and `src/app/StructuredData.jsx`.
- The sitemap and crawler rules are served at `/sitemap.xml` and `/robots.txt`.
- The browser and web manifest icons use `public/Favicon.svg`. An Apple touch icon is not set because the project has no suitable square raster logo asset.
- The web manifest is served at `/manifest.webmanifest` and reuses the existing SVG logo.
- The social preview image is `public/og-image.jpg` and is set in the homepage and product page metadata.
- Product detail pages are generated from `src/app/products/product-data.js`; add new published product routes there so the homepage cards and sitemap stay in sync.
- Search Console verification is pending. After Google provides the real token, add `verification: { google: "REAL_TOKEN" }` to the metadata export in `src/app/layout.jsx`; do not commit a placeholder value.
- After deployment, verify the domain in Google Search Console, submit `https://sindhstationers.com/sitemap.xml`, and review indexing. Google Analytics is not configured. Deploying to Vercel, connecting the domain, and testing the live site remain manual tasks.
