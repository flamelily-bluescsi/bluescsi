<div class="price-selector" style="background: #f8f9fa; border: 2px solid #004e92; border-radius: 8px; padding: 1.5rem; margin: 1.5rem 0;">
  <label for="deliveryOption" class="form-label" style="font-weight: 600; font-size: 1.1rem; margin-bottom: 0.5rem; display: block;">Select Delivery Region:</label>
  <select class="form-select" id="deliveryOption" onchange="updatePrice()" style="border: 2px solid #004e92; padding: 0.75rem; font-size: 1.1rem; margin-bottom: 1rem; width: 100%;">
    <option value="">-- Please select your region --</option>
  {%- comment -%}
    One option per variant in _data/price_options.yml that this page has a
    cart_price_<key> for. Optional page fields:
      cart_with_label   name used in the "with"/"without" options (e.g. BlueSCSI)
      cart_uk_tracked   true to show "(48hr tracked)" on UK delivery
      cart_kit_tracked  true if kits are sent tracked, like the assembled version
      cart_colour       colour name for the standard options (e.g. BEIGE)
      cart_stock        stock key in _config.yml for the standard colour
      cart_stock_black  stock key in _config.yml for the black colour
  {%- endcomment -%}
  {%- for opt in site.data.price_options -%}
    {%- assign field = "cart_price_" | append: opt.key -%}
    {%- assign price = page[field] -%}
    {%- unless price -%}{%- continue -%}{%- endunless -%}

    {%- if opt.colour -%}
      {%- assign stock_field = "cart_stock_" | append: opt.colour -%}
      {%- assign colour = opt.colour | upcase -%}
    {%- else -%}
      {%- assign stock_field = "cart_stock" -%}
      {%- assign colour = page.cart_colour -%}
    {%- endif -%}
    {%- assign stock_key = page[stock_field] -%}
    {%- if stock_key -%}
      {%- unless site[stock_key] > 0 -%}{%- continue -%}{%- endunless -%}
    {%- endif -%}

    {%- assign label = opt.flag | append: " " -%}
    {%- if colour -%}{%- assign label = label | append: colour | append: " - " -%}{%- endif -%}
    {%- assign text = opt.text | replace: "{with}", page.cart_with_label -%}
    {%- assign label = label | append: text | append: " - £" | append: price -%}
    {%- if opt.tracked_kit_note and page.cart_kit_tracked -%}
      {%- assign label = label | append: " (" | append: opt.tracked_kit_note | append: ")" -%}
    {%- elsif opt.note -%}
      {%- assign label = label | append: " (" | append: opt.note | append: ")" -%}
    {%- elsif opt.tracked_note and page.cart_uk_tracked -%}
      {%- assign label = label | append: " (48hr tracked)" -%}
    {%- endif -%}
    {%- assign suffix = opt.key | remove: "_" -%}
    {%- assign sku = page.cart_itemid | append: suffix %}
    <option value="{{ suffix }}" data-price="{{ price }}" data-sku="{{ sku }}">{{ label }}</option>
  {%- endfor %}
  </select>
  
  <div id="priceDisplay" style="display:none; font-size: 1.4rem; font-weight: 700; color: #004e92; margin: 1rem 0;">
    Price: £<span id="priceAmount">0</span>
  </div>
  
  <button class="btn btn-success btn-lg" id="addToCartBtn" onclick="addToCart()" disabled style="width: 100%; padding: 1rem; font-size: 1.2rem; font-weight: 600;">
    🛒 Add to Cart
  </button>
</div>

<style>
.price-selector .form-select:focus {
  border-color: #ff6b35;
  box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.25);
}

#addToCartBtn:disabled {
  background: #ccc !important;
  border-color: #ccc !important;
  cursor: not-allowed;
}

#addToCartBtn:not(:disabled):hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}
</style>