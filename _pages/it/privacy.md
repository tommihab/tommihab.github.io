---
layout: single
title: "Informativa sulla privacy"
permalink: /it/privacy/
locale: it
portfolio_route: privacy
noindex: true
sitemap: false
author_profile: true
author: it
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
{% assign privacy = legal.sections | default: site.data.legal.en.sections %}
{% for section in privacy %}
<h2>{{ section[0] | escape }}</h2>
{{ section[1] | markdownify }}
{% endfor %}
<h2>{{ legal.contact | escape }}</h2>
{% include portfolio/legal-address.html %}
