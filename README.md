# AROFA website

## Local development

```bash
pnpm install
pnpm dev
```

The site is available at `http://localhost:3000`.

## Contact configuration

Copy `.env.example` to `.env.local` and replace every example value:

- `NEXT_PUBLIC_AROFA_WHATSAPP_NUMBER`: WhatsApp number with country code and digits only.
- `NEXT_PUBLIC_AROFA_PHONE`: public phone number as it should appear on the site.
- `RESEND_API_KEY`: API key used to deliver contact and quote enquiries.
- `INQUIRY_TO_EMAIL`: inbox that receives enquiries (the legacy `BUSINESS_EMAIL` name is still supported).
- `INQUIRY_FROM_EMAIL`: sender address on a domain verified by Resend. The API intentionally returns a configuration error until this is set; it does not use Resend's shared onboarding sender.

Restart the development server after changing environment variables. Without the
email variables, the form returns an honest configuration error and does not
discard a visitor's enquiry silently.

Set these values in the production host's environment settings as well as in
`.env.local`; local configuration is not deployed automatically. After
deployment, submit one real contact request and confirm that both the business
inbox and the visitor confirmation arrive. Never commit `.env.local` or a live
Resend API key.

## Launch review

- Confirm public phone, WhatsApp number, inbox and operating area.
- Point the purchased domain to the production host and verify its DNS before launch.
- Confirm product specifications, performance claims, partner logos and project images are accurate and approved for publication.
- Have the privacy, terms and cookie pages checked against AROFA's actual data handling and legal details.
- Check the home page, contact form, language switcher, product links and mobile navigation on the deployed domain.
- Configure production environment variables and verify the inquiry email delivery end to end.
- Review the deployed sitemap at `/sitemap.xml` and robots rules at `/robots.txt`.

## Verification

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
