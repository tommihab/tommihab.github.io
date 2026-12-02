---
layout: single
title: "Projects"
permalink: /projects/
locale: en
portfolio_route: projects
author_profile: true
---

{% assign copy = site.data.portfolio[page.locale] %}
{% include portfolio/projects.html %}
