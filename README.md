# Lens & Light Studio — Photography Website Template

A hand-built, responsive multi-page photography portfolio using plain HTML, CSS and JavaScript.

## Pages
- `index.html` — hero slideshow, featured work, about strip, testimonial and booking CTA
- `portfolio.html` — masonry-style columns and category filters (Wedding, Portrait, Fashion, Product, Travel)
- `gallery.html` — album landing page
- `services.html` — service packages and indicative pricing
- `about.html` — studio introduction
- `contact.html` — booking enquiry form (front-end demo)
- `404.html` — custom not-found page

## Stack
HTML5, CSS3, vanilla JavaScript, Remix Icon CDN can be added if desired. Google Fonts (Cormorant Garamond + Montserrat). No framework and no build step.

## Run locally
Open `index.html` in a browser. For a local server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Customize
- Change colors, fonts and spacing at the top of `css/style.css` in `:root`.
- Replace demo image URLs with your own licensed photographs.
- Edit navigation labels in each page's shared header.
- Update packages and prices in `services.html`.
- Replace the `.example` email and studio location in `contact.html`.
- The booking form currently validates in the browser and displays a demo confirmation. Connect it to Formspree, Netlify Forms or your own backend to receive submissions.

## Image credits
Images are loaded from Unsplash image URLs for demo presentation. Confirm usage rights and replace them with properly licensed/client-owned images before commercial distribution. The template does not bundle those remote images.

## Deployment
Push the folder to a public GitHub repository and import it into Netlify, or drag the folder into Netlify Drop. Ensure the published directory is the project root.
