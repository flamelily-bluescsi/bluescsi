---
layout: page
permalink: /picoideall
title: PicoIDE Deluxe IDE/ATAPI drive emulator
cart_name: "PicoIDE Deluxe drive emulator"
cart_description: "PicoIDE Deluxe IDE/ATAPI drive emulator - Fully Assembled"
cart_itemid: picoide
cart_uk_tracked: true
cart_colour: BEIGE
cart_stock: picoidebeige
cart_stock_black: picoideblack
cart_soldout_label: "Coming soon"
cart_price: 106
cart_price_uk: 106
cart_price_us: 128
cart_price_row: 122
cart_price_uk_black: 106
cart_price_us_black: 128
cart_price_row_black: 122
cart_image: "assets/img/picoide-front.webp"
cart_image1: "assets/img/picoide-black.webp"
tags: 
  - pide
---

##### 🌍🇬🇧 PicoIDE Deluxe IDE/ATAPI drive emulator 🇬🇧🌍

{% include carousel2.html %}

PicoIDE Deluxe is an IDE/ATAPI drive emulator, powered by a RP2350 on the mainboard and a ESP32-C3 on the front panel. The front panel is a 1.3" 128x64 OLED screen with 4-way navigation buttons. See the documentation [Get Started Page](https://picoide.com/docs/getting-started/){:target="_blank"} for a quick setup guide.

The PicoIDE emulates ATAPI CD-ROM and IDE fixed hard drives
* .bin/.cue or .iso image support for CD-ROM
* .img/.hda/.vhd/.hdf for HDD
* Built-in CD audio output on 3.5" jack and MPC-2 header
* Supports PIO modes 0-4 and multi-word DMA modes 0-2
* WiFi for remote control and upload/management of disk images
* RGB activity LED
* Injection moulded 3.5" drive bay enclosure (Beige or Black. Choose colour below)

Get a [Molex to Berg Floppy Drive Power Cable](/molex){:target="_blank"} for interfacing PicoIDE (or other peripherals) to standard AT or ATX power supplies.

Price includes shipping costs. Make sure you choose the correct delivery region from the dropdown.

&#128221; STOCK COUNT : Beige - {{site.picoidebeige}} Black - {{site.picoideblack}}

{% if site.picoidebeige > 0 or site.picoideblack > 0 %}
{% else %}
##### We hope to have stock around February 2027.
{% endif %}

{% if site.picoidebeige > 0 or site.picoideblack > 0 %}
{% include price.md %}
{% else %}
{% include outofstock.md %}
{% endif %}