# Tricity Properties • Homepage SEO

Open index.html directly for preview. This copy is marked noindex while the domain, actual inventory, forms and verified business information are pending. Restrict access separately if a preview is confidential.

## Launch

1. Replace demo listings, partner names and testimonials with authorized content. Confirm photo rights, contact details and form handling. Update both js/data.js and the initial HTML cards whenever inventory changes. Later, render both from the admin database. Review title, description and service areas.
2. Use Node.js 20+ locally in this folder. Replace YOUR-DOMAIN with the actual public host including www if applicable. Run the first command to prepare and the second only for launch.

    node tools/seo.mjs https://YOUR-DOMAIN
    node tools/seo.mjs https://YOUR-DOMAIN --live

The first command retains noindex. The second enables indexing and adds the sitemap reference to robots.txt. Both generate the root canonical, social URLs, linked WebSite and Organization data and sitemap.xml. Running without --live reverts to noindex. Back up the folder before changing it.

3. Deploy index.html, robots.txt, sitemap.xml, css, js, fonts and images at the HTTPS root. Redirect alternate hosts, HTTP and /index.html to the canonical root. Keep tools and notes off the public server.
4. Confirm the live page, images and sitemap return HTTP 200, check for conflicting noindex headers, validate structured data and inspect the root URL in Google Search Console. Submit sitemap.xml. Test mobile performance and social previews.

Only the homepage has a standalone URL. Filters and dialogs are not separate SEO pages. Add real location and property URLs with unique content, internal links and canonical URLs when those pages are built. No fabricated LocalBusiness, offers or review markup is included.
