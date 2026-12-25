# myMakan

A guide to Malaysian food and restaurants in Melbourne.

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The normal `npm run build` and `npm start` commands continue to run the Next.js server.

## Deploy to Amazon CloudFront

The site can be exported as static files and served from a private S3 bucket through CloudFront. No Next.js server is needed. This setup requires an AWS account, an S3 bucket, a CloudFront distribution and the AWS CLI configured with appropriate permissions.

1. Run `npm ci` and `npm run build:cloudfront`. Upload the **contents** of `out/` to a dedicated S3 bucket, for example:

   ```bash
   aws s3 sync out/ s3://YOUR_BUCKET_NAME/
   ```

2. Create a CloudFront distribution with the S3 bucket as its origin. Use the S3 REST endpoint (not the website endpoint), enable Origin Access Control (OAC), and grant the distribution access through the bucket policy. Keep public access blocked. Set the default root object to `index.html` and redirect HTTP to HTTPS.
3. Create a CloudFront Function using the contents of `scripts/cloudfront-rewrite.js`, publish it, and associate it with the distribution's default cache behavior on **viewer request**. This maps nested page URLs to their exported `index.html` files. Preserve the query string for client-side search.
4. Attach a response headers policy to the cache behavior with the following Content-Security-Policy, enabling origin override. Static exports cannot apply the Next.js `headers()` configuration themselves:

   ```text
   default-src 'self'; img-src 'self' data: https://images.unsplash.com https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://unpkg.com; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://nominatim.openstreetmap.org;
   ```

5. Optionally configure CloudFront custom error responses for origin 403 and 404 errors to serve `/404.html` with HTTP status 404. A private S3 origin may return 403 for missing objects; mapping all 403s to 404 also hides genuine access-denied errors.

After changes, rebuild and sync `out/` again, then invalidate CloudFront paths as needed (for example, `/*`). Remove obsolete objects separately if required; do not delete objects in a shared bucket. Test direct navigation and refresh on nested restaurant and dish pages, search, and the map through the distribution URL.

The static export disables Next.js image optimization, so images are delivered directly from their original sources. The CloudFront build uses `CLOUDFRONT_EXPORT=1` and does not change the normal server build.
