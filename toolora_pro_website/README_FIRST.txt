TOOLORA PRO — DEPLOYMENT AND LAUNCH GUIDE
========================================

WHAT THIS PACKAGE INCLUDES
- Professional responsive Toolora website (desktop, tablet, mobile)
- Global Google Fonts catalogue integration through a Netlify serverless function
- Search, category filters, script/language filters, popularity/alphabetical/recent/style sorting
- Live specimen preview with size, weight and italic controls
- Load-more pagination, saved favourites, copy CSS and official font details links
- Font pairing studio with shuffle, custom sample and copyable CSS
- 12 browser-based utilities: word counter, case converter, gradient studio, WCAG contrast checker, JSON formatter, URL encoder/decoder, Base64 converter, password generator, UUID generator, percentage calculator, text cleaner and line sorter
- PWA manifest and basic offline caching for static assets
- SEO metadata, robots.txt, sitemap placeholder, privacy and terms draft pages
- Netlify function so the Google Fonts API key stays on the server, not in public JavaScript

IMPORTANT: THIS IS A STRONG STARTER, NOT A FINISHED COMMERCIAL BUSINESS
No revenue, SEO ranking, legal compliance, analytics, ads, affiliate tracking, payments, accounts, admin dashboard, cloud database, AI services or customer support system is included. Do not promise users that every font in existence is listed. The live catalogue covers the font families returned by Google Fonts, not every commercial font worldwide. Script metadata indicates writing-system support; it does not prove that a font belongs to a particular country.

DEPLOY TO YOUR EXISTING NETLIFY SITE
1. Extract this ZIP on your computer.
2. Open https://app.netlify.com/ and select your existing Toolora site.
3. For the easiest deploy, use Netlify's Git-connected deployment or Netlify CLI because this project includes a serverless function and netlify.toml. A plain drag-and-drop static deploy may publish the page but will NOT build the function.
4. Recommended beginner path: create a GitHub repository, upload the contents of this folder (not the outer folder), then in Netlify choose Add new project > Import an existing project > GitHub and deploy. Build command can be left blank; publish directory is ".".
5. In Netlify: Site configuration > Environment variables > Add variable:
   Key: GOOGLE_FONTS_API_KEY
   Value: your Google Fonts Developer API key
6. In Google Cloud Console, create or select a project, enable Google Fonts Developer API, create an API key, and apply suitable API restrictions. Keep quotas/usage monitored. Add the key only to Netlify environment variables, never to app.js or a public HTML file.
7. Trigger a new deploy after adding the environment variable.
8. Open your site and check the font status. It should say the live catalogue is connected and show the current family count.

IF YOU DO NOT ADD THE API KEY
The website still works and shows a small starter font set. The serverless endpoint returns a clear configuration message and the page falls back gracefully.

BEFORE PUBLIC LAUNCH
- Replace YOUR-DOMAIN.example in sitemap.xml and robots.txt with your real custom domain; update canonical/OG metadata if you add a domain.
- Review and rewrite privacy.html and terms.html for your actual operator, jurisdiction, contact information and services. These are draft templates, not legal advice.
- Test all tools and font previews on current Chrome, Safari, Firefox, iOS and Android.
- Add an accessible contact channel and a real support process.
- Add analytics only after selecting a provider and implementing the correct privacy disclosures/consent where required.
- Apply for advertising or affiliate programs only after you have original useful content, a privacy policy, terms, and meet each provider's eligibility requirements. Do not expect automatic/passive income.
- Add category landing pages, font guides, original tutorials and structured metadata before investing in SEO.
- Consider an admin/content workflow, monitoring, backups, error reporting and a database only when the directory becomes large enough to need them.

FONT LICENSING
The website links to provider pages and loads font previews from Google Fonts. Do not rehost or redistribute font files unless the individual licence explicitly permits it. Check licence details for each family and use case.

SUPPORTING REFERENCES
Google Fonts Developer API: https://developers.google.com/fonts/docs/developer_api
Google Fonts FAQ/licensing: https://developers.google.com/fonts/faq
Netlify Functions: https://docs.netlify.com/functions/overview/
Netlify environment variables: https://docs.netlify.com/environment-variables/overview/
