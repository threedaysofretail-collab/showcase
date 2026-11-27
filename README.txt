ARMYTEK OPTOELECTRONICS LIMITED — B2B WEBSITE

This is a static website. No installation, compilation, npm, database or
server application is needed. The root index.html is the home page.

QUICK START
1. Upload the repository contents into your website document root.
2. Review public company settings in config.js. No secret keys belong there.
3. Open index.html through your HTTP/HTTPS website and check the pages.
4. Prepare a test email draft and send it from your own email application.
   The website itself does not send a message or collect form entries.

The final hosting archive will be created after design/content revisions.
No release archive is included in this working version.

GITHUB PAGES
Use Settings > Pages > Deploy from a branch > main > /(root).
Expected preview: https://threedaysofretail-collab.github.io/showcase/
This is the website itself; there is no dist directory or redirect wrapper.
No custom domain is configured by the repository.

WHAT TO EDIT
config.js                   Public company details and email subject.
assets/css/site.css         Layout, colours, typography and mobile rules.
assets/js/site.js           Menus, model carousels and email-draft behaviour.
catalog/*.html              Category pages and model slides/specifications.
index.html                  Home page; category links and short enquiry form.
about.html                  Company profile and complete registration details.
partnership.html / b2b.html  Cooperation process and quotation-based terms.
contacts.html               Company address, business hours and email.
contact-form.html           Full enquiry draft form.
news.html                   Product highlights, not dated news announcements.
privacy.html / terms.html   Website privacy and usage information.
404.html                    Standalone error page.
SOURCES.txt                 Research notes and specification references.
CHECK.txt                   Verification results and limits.
PLACEHOLDERS.txt             Open owner decisions and missing items, if any.

Public company text is bound to config.js when JavaScript runs. Static HTML
fallbacks and structured data match the initial approved settings. If legal
details change, also update the marked HTML fallback text and structured
data so no-JavaScript views and metadata remain consistent. Changing the
production domain also requires updating canonical/Open Graph URLs,
structured-data URLs, sitemap.xml and robots.txt.

CONTACT MECHANISM
Name, email, message and Privacy Policy acknowledgement are required.
Company, phone and model are optional. This is a draft helper, not an online
submission service. Prepare email displays a copyable draft. The visitor
then opens an email application and sends the message themselves. If an
email application is unavailable, copy the draft and use webmail. Very long
drafts use the copy option instead of an unreliable email link.
Editing a field invalidates the previous draft; prepare it again to use it.
The website does not report that a message was sent or delivered.

CAROUSELS
Each category has its own static HTML page. JavaScript displays one model at
a time. Previous/Next, Left/Right, Home/End, model links and horizontal touch
swipes are supported. No automatic rotation is used. Without JavaScript,
all model slides remain readable. Form controls remain disabled and direct
email links remain available.

HOSTING NOTES
All operational asset/navigation links are relative. Production SEO URLs
are absolute by design. On Apache, .htaccess supplies compression, caching,
directory-listing protection and a domain-root custom error document.
For a subdirectory, adapt the ErrorDocument path to that directory.
Nginx ignores .htaccess; configure its own 404/caching/compression settings.
GitHub Pages handles its own publication and ignores Apache directives.
The 404.html file can always be opened directly; an error response at a
deeply nested unknown URL may require a host-specific base path for assets.
HTTPS redirection is commented out until hosting/certificates are ready.

CONTENT NOTES
The former compiled showcase and its assets are removed from the current
working tree. Git history remains available for recovery.
The selection contains 12 model slides in three neutral product categories.
Photos are local studio/product images supplied earlier by the owner, with
new size/format optimisation. The Elf C2 Max LR image shows its retail box.
This is not a stock feed. Availability and order conditions are by quotation.
Regional store promises are not automatically asserted for this company.
The requested wholesale reference could not be retrieved during research.

No embedded map, remote font, tracking script, external framework or PHP is
used. Product-description images are hosted locally as described below.
The privacy note uses session storage for one dismissal preference only.
Names, addresses and form entries are not saved in browser storage.

Privacy/website terms describe this static enquiry workflow. The company
should review its actual correspondence retention, hosting and email
provider arrangements before final release; this is not a certification.

VALIDATION
See CHECK.txt for the actual checks performed and remaining live review.
Do not claim that an email has been delivered based on the draft preview.

DARK PRESENTATION — 27 November 2026
All pages use a graphite theme, readable light text and warm yellow CTAs.
The home page uses five local photographs adapted from the owner-supplied
reference archive: workbench, maintenance, outdoor route, cycling and camping.
Category/model structure, company records and the email draft remain intact.
The theme is shared through assets/css/site.css. HTML style links include a
version query so browsers request the new theme after publication.
No backend files or alternative contact records are added by this update.

NEUTRAL PALETTE UPDATE
The interface now follows the owner-approved RU palette: #0f0f0f page,
#181818/#161616/#202020 surfaces, #393939/#474747 borders, white and neutral
gray text, and solid #f9b000 accents. No blue-tinted interface colours remain.
Existing photographs retain their natural colours. Layout and behaviour are
unchanged.

MODEL NAVIGATION UPDATE — 27 November 2026
Category pages show all models and Previous/Next controls above the active
product. Numbered buttons and a total count expose the full range. Mobile
uses two selector columns and full-width Previous/Next controls. The home
and catalogue overview show 7/3/2 model counts and 12 models in total.
Descriptions now use local image URLs as described below.

LOCAL PRODUCT DESCRIPTIONS — 27 November 2026
The owner-supplied Slides(2).zip contains 120 JPEG files for 12 models.
114 original JPEG files are stored under assets/img/slides/<model>/<number>.jpg.
No image re-encoding, cropping or resizing is applied. Original file numbering
is retained in paths; accessible labels count only displayed images.

Excluded originals:
wizard-wr: 02, 07; elf-wr: 02; prime-pro: 03, 04; crystal-3d: 10.
These exclusions retain the prior review decision for wording and imagery.
All other models display ten images. wizard-wr and prime-pro display eight;
elf-wr and crystal-3d display nine.

The existing lazy image loader, full-size links, model switching and error
states remain unchanged. All image and fallback links point to local files.
Without JavaScript, each model provides links to all its retained local images.
There are no external product-description links in category pages.
