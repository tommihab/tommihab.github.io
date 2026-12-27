---
layout: single
title: "Privacy notice"
permalink: /privacy/
locale: en
portfolio_route: privacy
noindex: true
sitemap: false
author_profile: true
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
{% assign privacy = legal.sections | default: site.data.legal.en.sections %}
{% for section in privacy %}
<h2>{{ section[0] | escape }}</h2>
{{ section[1] | markdownify }}
{% endfor %}
<h2>{{ legal.contact | escape }}</h2>
{% include portfolio/legal-address.html %}
