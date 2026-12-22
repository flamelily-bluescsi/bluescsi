---
layout: default
note: true
permalink: /picoide
tags: 
  - nopaypal
---
######  PicoIDE Products -- COMING SOON

{% assign cat_items = site.pages |  where_exp:"page", "page.tags contains 'pide'" %}

<div class="container">

<u>PicoIDE Products</u>
<div class="row">
  {% for page in cat_items %}
<div class="col-md-4" markdown="1">
{% include listnoprice.md %}
</div>
    {% endfor %}
</div>
</div>