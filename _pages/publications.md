---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
abstract_lines: 4  # abstracts longer than this many lines are collapsed with a "Show more" button; delete this line to turn it off
---

{% if site.author.googlescholar %}
  <div class="wordwrap">You can also find my articles on <a href="{{site.author.googlescholar}}">my Google Scholar profile</a>.</div>
{% endif %}

{% include base_path %}

{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}
