OZ PILOT CARS — WEBSITE FILES
=============================

PAGES
  index.html      Home
  services.html   Services
  about.html      About us
  fleet.html      Fleet & equipment
  coverage.html   Coverage (states and types of moves)
  gallery.html    Photo gallery (filters + click-to-enlarge)
  reviews.html    Client reviews
  faq.html        FAQs
  contact.html    Quote form + contact details
  privacy.html    Privacy policy
  404.html        "Page not found" page

SHARED FILES
  style.css       All styles (one file for every page)
  script.js       All interactions (menu, animations, form, reviews slider, gallery)
  logo.png        Logo
  favicon.png     Browser tab icon
  images/         Photos

BEFORE GOING LIVE — replace on EVERY page (use Find & Replace across all files)
  0400 000 000                 -> real phone number (as shown)
  61400000000                  -> real phone in international format (calls + WhatsApp links)
  bookings@ozpilotcars.com.au  -> real email
  #google-reviews              -> Google reviews link
  [placeholders] on reviews    -> real client reviews (index.html and reviews.html)
  [4.9] / [number]             -> real Google rating and review count
  25+ yrs                      -> real years of experience
  privacy.html                 -> add the date and have it checked

QUOTE FORM
  The form shows a thank-you message but does not send anywhere yet.
  Connect it to email/CRM in script.js (see the TODO with the Formspree example).

ADDING GALLERY PHOTOS
  Put the photo in images/, then in gallery.html copy one <figure class="gal-item"> block,
  change src, alt and caption, and set data-cat to loads, vehicles and/or ag.
  Delete the "Add your photo" blocks when you have real photos.
