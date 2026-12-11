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

The website lists OmniMDM product areas but does not publish an implementation
status for individual capabilities. Verify platform functionality against the
management-platform source before making availability claims.

## Contact form delivery

The contact form sends submissions through the Resend API to
`contact@omnimdm.store`. Configure these server-only variables in the local
environment or in Vercel for each deployment environment:

- `RESEND_API_KEY` — a Resend API key, stored as a secret.
- `RESEND_FROM_EMAIL` — a sender identity verified with Resend, such as
  `OmniMDM <contact@omnimdm.store>`.

Do not use a `NEXT_PUBLIC_` prefix for either variable. The form returns an
unavailable response until both variables are configured. Never commit API
keys or add them to client-side code.
