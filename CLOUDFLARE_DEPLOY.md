# Cloudflare .com Deployment Notes

This project is ready to deploy directly to Cloudflare Workers + D1 with your own domain.

## Current Status

- Static files are in `dist/`.
- The Worker entry is `dist/server/index.js`.
- Database migrations are in `drizzle/`.
- Cloudflare config is `wrangler.jsonc`.
- The D1 binding name used by the code is `DB`.

## Recommended Path

1. Buy a `.com` domain.
   - Cloudflare Registrar is the simplest if the domain is available there.
   - Namecheap / Porkbun / Squarespace Domains also work, but then point nameservers or DNS records to Cloudflare.

2. Log in to Cloudflare CLI:

   ```bash
   npx wrangler login
   ```

3. Create the D1 database:

   ```bash
   npx wrangler d1 create kaige-website-db
   ```

4. Copy the returned `database_id` into `wrangler.jsonc`.

5. Apply migrations:

   ```bash
   npx wrangler d1 migrations apply kaige-website-db --remote
   ```

6. Set administrator password secrets.
   The Worker reads these production secrets first:

   ```bash
   npx wrangler secret put ADMIN_PASSWORD_SALT
   npx wrangler secret put ADMIN_PASSWORD_HASH
   ```

7. Deploy:

   ```bash
   npx wrangler deploy
   ```

8. Attach your domain in Cloudflare:
   - Workers & Pages
   - Select `kaige-website`
   - Settings
   - Domains & Routes
   - Add Custom Domain
   - Enter your `.com` domain or subdomain

## Notes

- These commands only affect the current website folder.
- They do not touch your CS61B repository unless you run them from that repo.
- Keep this website in its own GitHub repository.
- Do not reuse your administrator password on other websites.
