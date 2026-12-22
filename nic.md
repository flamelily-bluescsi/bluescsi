---
layout: page
title: Black NIC PCB
permalink: /nic
cart_itemid: nicpcb
cart_stock: nic
cart_name: "Black NIC PCB for Denise"
cart_description: "Black Network card PCB for Denise"
cart_price: 30
cart_price_uk: 30
cart_price_us: 45
cart_price_row: 42
cart_image: "assets/img/nicblack.webp"
tags: 
  - amiga
---

##### 🇬🇧 Black NIC PCB for Denise 🇬🇧

  <p class="lead text-center">
    <img src="{{page.cart_image}}" class="img-thumbnail" alt="{{page.cart_description}}">
  </p>

This is a carefully designed slim (15,4 x 5,3 cm) 10Mbit Zorro II Compatible AMIGA Network Card. We have a limited supply of Black Gold (ENIG). This card was designed as an accessory for Denise. A slim network card perfect for those Mini-ITX chassis. It will of course work in big box Amiga's too - A2000, A3000 and A4000. Already supported by AmigaOS TCP/IP stacks like Miami, AmiTCP and RoadShow with existing drivers [(Ariadne2).](https://amiga.resource.cx/exp/ariadne2){:target="_blank"}

This is not ready for plug & play! It is a bare PCB, with a MACH111 CPLD and Flash IC. This is a Super slim Zorro II AMIGA Compatible Network Card for Denise. This is low profile so will fit in compact Mini ITX cases. You will need to source extra components. The CPLD (U7) is programed with the JED firmware. You can get the [BOM details here](https://nextcloud.syntaxsociety.se/index.php/s/oxiJyBPqgZe8cGT){:target="_blank"}.

* Amiga Zorro II network card PCB
* MACH111 CPLD and Flash IC included
* No extra components or connectors included

&#128221; STOCK COUNT: {{site.nic}}

{% if site.nic > 0 %}
##### £{{page.cart_price}} &nbsp; {{site.icon}}[Add to cart](/cart#{{page.cart_itemid}})
{% else %}
{% include outofstock.md %}
{% endif %}