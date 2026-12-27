---
layout: single
title: "Legal notice (Impressum)"
permalink: /impressum/
locale: en
portfolio_route: impressum
noindex: true
sitemap: false
author_profile: true
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
## {{ legal.operator }}

{% include portfolio/legal-address.html %}

{{ legal.purpose }}
