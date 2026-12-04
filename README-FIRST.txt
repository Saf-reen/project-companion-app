HOW TO USE THIS ZIP
1. Unzip it, then copy everything inside "qrl-fixes" into your project folder, replacing files when asked.
   (Folders match your project, e.g. src/routes/ goes into your src/routes/.)
2. Delete this old file from your project:   public/logo.jpeg   (replaced by public/logo.png)
3. In the project folder run:   npm install
   (it adds two font packages: @fontsource-variable/figtree and @fontsource-variable/bricolage-grotesque)
4. Check it works:   npm test   then   npm run build   then   npm run lint
5. Optional: if you use npm (not bun), delete bun.lock so the two lock files don't disagree.
6. On your host, set  SITE_URL=https://qrlpro.com  and  VITE_SITE_URL=https://qrlpro.com
   Cloudflare Pages users: delete public/_redirects (not needed there).
