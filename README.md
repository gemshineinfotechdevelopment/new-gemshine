# GEMSHINE website

Next.js (static export) · TypeScript · Tailwind CSS · Three.js / React Three Fiber · GSAP · Framer Motion · Lucide.
(LinkedIn / Instagram / Facebook icons come from `react-icons`, as Lucide no longer ships brand icons.)

## Run
    npm install
    npm run dev       # http://localhost:3000
    npm run build     # static site in ./out

## Publish
Upload the **contents** of `out/` to the root of your web host (cPanel `public_html`, Netlify, Vercel, Cloudflare Pages, etc.).
It must be served over HTTP(S); double-clicking index.html will not work. It assumes the domain root, not a sub-folder.

## Edit
- `lib/site.ts`: contact details, website URL, social links, services, verified statistics.
- `.env.local` (see `.env.example`): optional form endpoint. Rebuild after changing it. Test a real submission, and update the privacy policy to name the provider.
- `app/privacy/page.tsx`: privacy policy.

## Before launch
- [ ] Add LinkedIn, Instagram and Facebook URLs (icons are unlinked until then)
- [ ] Confirm https://gemshine.tech is the website address (used for SEO, sitemap, share image)
- [ ] Confirm +91 89460 45544 receives WhatsApp messages
- [ ] Check the map pin; for an exact pin, set `mapQuery` to "latitude,longitude"
- [ ] Decide how forms deliver: default opens the visitor's email app; an endpoint sends directly
- [ ] Review the "Why GEMSHINE" descriptions and other added wording
- [ ] Have the privacy policy reviewed
- [ ] Test on a real iPhone and Android phone
- [ ] Submit the sitemap in Google Search Console
