# Deploying CodeCraft Studio (free) + enabling the Admin Panel

## What was added
- **`/admin`** — a full content-management admin panel (Decap CMS) with sections for: Brand/Hero/About/Contact, Quotation calculator pricing, Services, Pricing plans, Portfolio projects, Student projects, Demo templates, Testimonials, FAQs, Blog posts, Technologies, Stats, Currencies.
- **Real PDF quotation download** — the "Generate PDF" / "Invoice" buttons in the Quotation section now build and download an actual `.pdf` file (via jsPDF), not a print-dialog trick.
- **Working contact form** — submits via FormSubmit (free, no backend needed) to the email set in Admin → Site Settings → Contact Info.
- **Honesty pass** — fabricated client testimonials/company names, invented awards ("Clutch Top 10", "Awwwards"), and a fake student-mentorship history (real IIT/NIT/BITS names attached to invented people) were removed or clearly re-labeled as illustrative examples, since publishing them as real could mislead visitors. Everything is now editable from the admin panel so you can swap in real results as you get them.

## 1. Push this project to GitHub
```bash
git init
git add .
git commit -m "CodeCraft Studio: admin panel, real PDF quotes, content fixes"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 2. Deploy to Netlify (free tier)
1. Go to https://app.netlify.com → **Add new site → Import an existing project**.
2. Connect GitHub and pick this repo.
3. Build settings are already set via `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy**. You'll get a URL like `https://your-site-name.netlify.app`.

## 3. Turn on the Admin Panel (Netlify Identity + Git Gateway — both free)
1. In your Netlify site dashboard: **Site configuration → Identity → Enable Identity**.
2. Under Identity → **Registration**, set it to **Invite only** (so strangers can't sign up to your admin).
3. Under Identity → **Services → Git Gateway**, click **Enable Git Gateway**. This lets the admin panel commit content changes to your GitHub repo on your behalf, using Netlify's own credentials (you never expose a GitHub token).
4. Still under Identity, click **Invite users** and invite your own email. You'll get an email with a link — it will drop you on the site and prompt you to set a password.
5. Open `https://your-site-name.netlify.app/admin/` and log in with that email/password.
6. Open `public/admin/config.yml` in the repo and replace `your-site-name.netlify.app` in `site_url` / `display_url` with your real Netlify URL, then commit — this only affects the "Preview" links inside the CMS, not functionality.

## How editing works
- Every save in `/admin` commits a JSON file straight to your GitHub repo (e.g. `src/content/services.json`).
- Netlify sees the new commit and **automatically rebuilds and redeploys the site** — changes go live in about 30–60 seconds. No database, no ongoing cost.

## Notes
- **This is a static site with a Git-backed CMS** — great for content (text, prices, images by URL), not for storing live user data like quotation submissions or contact leads long-term. Those currently go out via email/WhatsApp, not into a database. If you later want a dashboard of leads, that's a different (Supabase-backed) setup.
- **Custom domain / email**: `hello@codecraftstudio.com` in Contact Info is a placeholder — update it to your real email in Admin → Site Settings before going live, since the contact form and quotation "Email" button send there.
- **First contact-form submission** from a new domain requires a one-time confirmation click from FormSubmit — this is normal and only happens once.
