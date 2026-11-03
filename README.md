# React + Vite

## Anonymous reporting

Reporting is enabled by default for both the page and submission endpoint.
Set `VITE_ANON_REPORT_ENABLED=false` to temporarily disable reporting, or `true`
to explicitly enable it. Configure any override for both builds and functions
in Netlify, then redeploy when changing it. Locally, set it in `.env` and restart
Vite. While disabled, the form and CAPTCHA are not rendered and the endpoint
returns 404 without processing or sending reports.

`/anon-report` is a separate HTML entry so the main site's analytics and session
recording scripts never load on the reporting page. A discreet “Report issue” link
appears above the Safeguarding page footer; there are no main-menu or sitemap links
to the form. HTML metadata and Netlify response headers tell search engines not
to index it. Crawling remains allowed so crawlers can read these directives.

The form uses `VITE_RECAPTCHA_SITE_KEY`, and its Netlify function requires
`RECAPTCHA_SECRET_KEY`, `RESEND_API_KEY`, and `RESEND_FROM`. Reports go to
`safeguarding@ruzawi.com`. No sender identity, IP address, request headers,
or CAPTCHA token is included in the email or logged by the function. Hosting and
CAPTCHA providers may still process connection data. The report text itself can
contain identifying information supplied by the reporter.

Run `node --test scripts/anon-report.test.js` for mocked validation and delivery
checks; these tests never send real reports.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Pupil application portal

`/online-applications` is now a preparation page linking to the separate verified
application portal. Existing Apply Now links and `/online-application` redirects
continue to reach that page. It retains document requirements, fees/bank details
and the admissions process notice, but collects no pupil details or files.

Set `VITE_APPLICATION_PORTAL_URL=https://apply.ruzawi.com/apply` in the Netlify
**build** environment only when that portal is deployed and tested. Use the actual
approved portal hostname if different. The URL must use HTTPS and contain no
credentials, query string or fragment. Rebuild/redeploy when changing it. Without
a valid configured URL, the page displays a temporary-unavailability notice and
the Registrar contact instead of sending families to an unconfigured service.
The value is a public destination, never an API secret.

The old `/.netlify/functions/application-confirmation` function now returns HTTP
410 for every request without parsing documents, forwarding to the internal API,
or sending application/failed-attempt emails. There is no fallback to the legacy
submission path. The new portal collects documents directly, so they do not pass
through this site's Netlify function, its email templates or its analytics/session
recording scripts. Other website forms remain separate.

Coordinate the website deployment with the internal-server/intake cutover. First
provision the isolated intake service, database migration/restricted credentials,
Turnstile, verified email sender, private encrypted storage and ClamAV scanner.
Confirm email links, submissions and staff review work end to end. Then configure
the portal URL, deploy this website and retire internal legacy intake together.
See `server/docs/SECURE_APPLICATION_INTAKE.md` in the `ruzawi-internal` project.

For the intake service configuration, the existing published website documents
are `/privacy-policy` and `/terms-of-use`; use their full HTTPS URLs. The latter
contains general website/admissions terms; the school's full enrolment/withdrawal
conditions still need to be supplied at the portal's configured admissions-terms
URL. Do not assume general website terms contain all enrolment conditions.

Remove obsolete application-only environment variables such as
`APPLICATION_BACKEND_ENDPOINT`, `APPLICATION_ADMIN_EMAIL` and
`APPLICATION_FAILED_EMAIL` from Netlify during cutover. Keep `RESEND_API_KEY`,
`RESEND_FROM`, and reCAPTCHA settings where still used by contact, recruitment and
anonymous-report forms. No secret email, Turnstile or internal API credentials
belong in Vite variables.

Checks: `node --test scripts/application-portal.test.js` and `npm run build`.
