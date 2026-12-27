---
layout: single
title: "Právní údaje (Impressum)"
permalink: /cs/impressum/
locale: cs
portfolio_route: impressum
noindex: true
sitemap: false
author_profile: true
author: cs
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
## {{ legal.operator }}

{% include portfolio/legal-address.html %}

{{ legal.purpose }}
