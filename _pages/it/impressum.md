---
layout: single
title: "Note legali (Impressum)"
permalink: /it/impressum/
locale: it
portfolio_route: impressum
noindex: true
sitemap: false
author_profile: true
author: it
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
## {{ legal.operator }}

{% include portfolio/legal-address.html %}

{{ legal.purpose }}
