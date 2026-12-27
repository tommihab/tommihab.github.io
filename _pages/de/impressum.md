---
layout: single
title: "Impressum"
permalink: /de/impressum/
locale: de
portfolio_route: impressum
noindex: true
sitemap: false
author_profile: true
author: de
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
## {{ legal.operator }}

{% include portfolio/legal-address.html %}

{{ legal.purpose }}
