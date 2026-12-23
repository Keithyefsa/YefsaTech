# YefsaTech

Company website for **YefsaTech: Turning Ideas into Digital Reality**, live at https://www.yefsatech.online

This is a regular website (not an installable app). Each product or project gets its own app in its own place.

## Structure

```
index.html          Main page (Home, Projects, Services, About, Contact)
404.html            Not-found page
css/styles.css      All site styles (includes the light theme and header theme toggle)
js/main.js          Year, scroll reveal, projects slideshow, menu, header theme toggle, billing sheet, floating chat
assets/images/      Optimised photos (team, project backgrounds, social preview)
assets/icons/       Brand icon and favicons
ai/                 Yefsa AI, its own installable app (own manifest and service worker)
service-worker.js   Clean-up script for the old site-wide worker (leave in place)
robots.txt, sitemap.xml, CNAME, .nojekyll
```

## Adding a project

Copy one `product-card` block in the Projects section of `index.html`, then change the link, icon, tag, title and description.
