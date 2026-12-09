# Nakkie's Portfolio

The live files of the portfolio site, version 3 (the dark redesign). Everything sits in one flat folder so it can be uploaded to GitHub in the browser. There is no build step on Cloudflare: it serves these files as they are.

The source (content JSON files, `build.py`, `style.css`, docs) is kept outside this repository. To change the site, edit the source, run `python3 build.py`, and upload the contents of its `deploy/` folder here.

## What is here
- `*.html`: the pages (home, work, services, about, contact, 404, policy pages, Moneris case studies)
- `site.<hash>.css`, `site.<hash>.js`, `init.js`: the design and every interaction
- `*.woff2`: fonts. Images, logos (`logo*.svg`, `badge.svg`) and icons sit alongside
- `sound.js` and `snd-*.mp3`: the site's sound (off until a visitor turns it on with the header button). Source and masters are in the project's `brand/sound/` folder; to keep it after a rebuild, see that folder's README
- `_worker.js`: the Cloudflare worker (security headers, redirects from old addresses, contact form at `/api/contact`)
- `wrangler.jsonc` and `assetsignore.txt`: Cloudflare settings. Keep them

## Contact form
The worker emails form messages through Resend. In Cloudflare, open the project, then Settings > Variables and Secrets (Production):
1. Add a secret named `RESEND_API_KEY` with a Resend API key that has **Sending access** only (not Full access). Never put the key in this repository.
   Until a sending domain is verified in Resend, the form sends from Resend's test address `onboarding@resend.dev`, which only delivers to the email you signed up to Resend with. So sign up to Resend with the same address messages should go to.
   If a send fails, Cloudflare's worker logs now show Resend's reason.
2. Optional variables: `TO_EMAIL` (where messages go) and `FROM_EMAIL`. Set `FROM_EMAIL` (for example `Nakkie <hello@mail.yourdomain.com>`) only after that domain shows Verified in Resend.
3. Redeploy (secrets only apply after a new deployment), then send a test message from the live Contact page.

## Still to replace
- Case study numbers marked SAMPLE. Those pages carry a Draft banner and `noindex` until every sample is replaced.
- The web address: `site_url` is still the temporary `pages.dev` address. Change it in the source `site.json` once there is a real domain.
