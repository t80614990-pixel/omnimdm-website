# OmniMDM public website

The OmniMDM website is a separate Next.js App Router application. It contains
public product and company information only; it does not connect to or modify
an MDM management backend.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production URL

Set `NEXT_PUBLIC_SITE_URL` to the canonical public origin before deployment.
The sitemap and robots metadata use this value. The current default is
`https://omnimdm.com`.

Product areas shown on the site are marked **In Development** and describe
planned capabilities, not currently available product features. The public
contact channel and privacy contact still need verified details before launch.
