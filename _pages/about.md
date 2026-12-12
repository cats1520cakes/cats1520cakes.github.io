---
layout: single
wowpage: true
title: About Me
excerpt: "Haoqi He (赫浩锜) works on language model post-training and agent safety at Sangfor Innovation Research Institute."
permalink: /
author_profile: true
stylesheets:
  - /assets/css/home.css
scripts:
  - /assets/js/show_publications.js
redirect_from:
  - /about/
  - /about.html
---
{% include home/intro.html %}
{% include home/news.html %}
{% include home/publications.html %}
{% include home/experience.html %}
{% include home/list.html id="projects" title="Projects" items=site.data.home.projects %}
{% include home/list.html id="awards" title="Awards" items=site.data.home.awards %}
