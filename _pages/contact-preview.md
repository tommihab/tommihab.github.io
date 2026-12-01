---
layout: single
title: "Contact form preview"
permalink: /contact/preview/
search: false
sitemap: false
author_profile: true
---

Have a question about one of my projects or an idea for a collaboration? Send me a message below or email me at [{{ site.email }}](mailto:{{ site.email }}).

<form action="https://formspree.io/f/xaeoroln" method="post">
  <label for="contact-name">Your name (optional)</label>
  <input id="contact-name" type="text" name="name" autocomplete="name">
  <label for="contact-email">Your email</label>
  <input id="contact-email" type="email" name="email" autocomplete="email" required>
  <label for="contact-message">Message</label>
  <textarea id="contact-message" name="message" rows="6" required></textarea>
  <p><small>Formspree forwards your message and contact details to my inbox.</small></p>
  <button type="submit" class="btn btn--primary">Send message</button>
</form>
