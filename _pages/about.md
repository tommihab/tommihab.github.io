---
layout: single
title: "About Me"
permalink: /about/
locale: en
portfolio_route: about
author_profile: true
---

{% assign copy = site.data.portfolio[page.locale] %}
{% include portfolio/about.html %}
