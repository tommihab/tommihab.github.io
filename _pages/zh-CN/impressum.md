---
layout: single
title: "法律声明（Impressum）"
permalink: /zh/impressum/
locale: zh-CN
portfolio_route: impressum
noindex: true
sitemap: false
author_profile: true
author: zh-CN
---

{% assign legal = site.data.legal[page.locale] | default: site.data.legal.en %}
## {{ legal.operator }}

{% include portfolio/legal-address.html %}

{{ legal.purpose }}
