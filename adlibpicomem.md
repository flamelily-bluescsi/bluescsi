---
layout: page
permalink: /adlibpicomem
title: I2S / AdLib Module for the PicoMEM ISA Expansion Card
cart_name: "AdLib Module for the PicoMEM"
cart_description: "AdLib Module for the PicoMEM ISA Expansion Card"
cart_itemid: adlibpicomem
cart_stock: adlib
cart_blurb: "For the PicoMEM ISA Expansion Card"
cart_with_label: "PicoMEM"
cart_price: 7
cart_price_with: 7
cart_price_without: 11
cart_image: "assets/img/adlib.webp"
cart_image1: "assets/img/adlibpicomem.webp"
tags: 
  - pm
  - adlib
---

##### AdLib Module for the PicoMEM Card - (not needed for PicoMEM 2)

{% include carousel2.html %}

This is to add a DAC (Digital to Analog converter) to your PicoMEM. It is an I2S / Adlib module that is designed to solder directly into the PicoMEM header pins. Add the "Only with a PicoMEM" option below to your cart as well as a PicoMEM, and we will solder this to those pins (as shown in the second picture). Freddy is updating support for future sound chips in later updates and this add-on will work for those too. Choose the "Separate Adlib Purchase" if you just want the AdLib card on its own.

The [PicoMEM 2](/picomem2) does not need this module since it has the DAC (Digital to Analog converter) on board.

This I2S module uses the PCM5102A DAC. Some configuration pins might need to be set on the module itself for proper operation. The instructions for the PicoGUS show a diagram of how these need to be set [here](https://github.com/polpo/picogus/wiki/Building-your-PicoGUS){:target="_blank"}. We check this for you if we solder it to the PicoMEM.

* PCM5102A Digital to Analog Converter
* Soldered onto your PicoMEM (if purchased with one)
* NOT needed for a PicoMEM 2 
* Please choose the right purchase option below (&#9207;)

&#128221; STOCK COUNT: {{site.adlib}}

{% if site.adlib > 0 %}
{% include price.md %}
{% else %}
{% include outofstock.md %}
{% endif %}