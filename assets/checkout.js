var cart = {};
if (typeof(Storage) !== "undefined" && localStorage.cart) {
	cart = JSON.parse(localStorage.cart);
}

// Automatic 10% discount?
let discount_percentage = 0;
let discount_total = 0;
if( Object.keys( cart ).length != 0 ) {
  
  let total = 0;
  let totals = [];
  totals[ 'UK' ] = 0;
  totals[ 'US' ] = 0;
  totals[ 'ROW' ] = 0;
  totals[ 'WITHOUT' ] = 0;

  for( const item in cart ) {
    const name = catalog[item].name;
    // The region is normally the last word of the name. V2 BlueSCSI and Ultra Wide
    // kits, and both colours of PowerShark and PicoIDE, have "- Kit" or a colour
    // after it, which is removed here so they count towards the discount. Other
    // kits and colours are low value, so they are left alone and do not count.
    const nameParts = name
      .replace( /^((?:V2 BlueSCSI|BlueSCSI Ultra - Wide) .*) - Kit$/, '$1' )
      .replace( /^((?:PowerShark|PicoIDE) .*) - (?:Beige|Black)$/, '$1' )
      .split( ' ' );
    const lastWord = nameParts[ nameParts.length - 1 ].toUpperCase();
    
    total += catalog[item].price * cart[item];
    
    // Check if name contains "WITHOUT"
    if( name.toUpperCase().includes('WITHOUT') ) {
      totals[ 'WITHOUT' ] += cart[ item ];
    } else {
      if( totals[ lastWord ] !== undefined ) {
  			totals[ lastWord ] += cart[ item ];
			}
    }
  }
  
  if( totals[ 'US' ] >= 2 ) { discount_percentage = 4; }
  if( totals[ 'UK' ] >= 2 ) { discount_percentage = 2; }
  if( totals[ 'ROW' ] >= 2 ) { discount_percentage = 4; }
  if( totals[ 'WITHOUT' ] >= 2 ) { discount_percentage = 2; }
  
  console.log( totals );
  
  if( discount_percentage > 0 ) {
    discount_total = ( total * discount_percentage ) / 100;
  } 
}

var cartHtml = "";
function drawCart(){
	if (Object.keys(cart).length == 0){
		cartHtml = "<h2>&#128722; Cart is empty</h2><p>Add items from their product pages</p>";
	}else{
		var total = 0 ;
		cartHtml = `<table><tr><td><b>Item</b></td><td><b>Description</b></td><td><b>Qty.</b></td><td><b>Price</b></td></tr>`;
		for (const item in cart) {
			cartHtml += `<tr><td>${catalog[item].name}</td><td>${catalog[item].description}</td><td>${cart[item]}</td>
			<td>${(catalog[item].price * cart[item]).toFixed(2)}</td></tr>`;
			total += catalog[item].price * cart[item];
		}
    
    if( discount_total > 0 ) {
      cartHtml += `<tr><td><b>SUB TOTAL</b></td><td></td><td></td><td>${(total).toFixed(2)}</td></tr>`;
      cartHtml += `<tr><td><b>Shipping Discount</b></td><td></td><td></td><td>-${(discount_total).toFixed(2)}</td></tr>`;
    }
    
		cartHtml += `<tr><td><b>TOTAL</b></td><td></td><td></td><td>${(total - discount_total).toFixed(2)}</td></tr>`;
		cartHtml += `</table>`;
		
	}

	document.getElementById("cartcontent").innerHTML = cartHtml;
	
	document.getElementById("paypalbutton").innerHTML = "";
	
	if (Object.keys(cart).length != 0){
		var items = [];
		var total = 0;
		
		for (const item in cart) {
			items.push({
				name: catalog[item].name,
				sku: item,
				unit_amount: {value: catalog[item].price.toFixed(2), currency_code: "GBP"},
				quantity: cart[item],
				category:"PHYSICAL_GOODS"
			});
			total += catalog[item].price * cart[item];
		}		

		const invoice_id = String(Date.now());
    							
    let total_with_discount = total - discount_total;
        
		paypal.Buttons({
			createOrder: function(data, actions) {
				return actions.order.create({
					purchase_units: [{
						invoice_id: invoice_id,
						amount: {
							currency: "GBP",
							value: total_with_discount.toFixed(2),
							breakdown: {
                item_total:{value:total.toFixed(2), currency_code: "GBP"},
                discount: {currency_code:"GBP",value:discount_total.toFixed(2)}
              },
              
						},
						items: items,						
					}]
				});
			},
			onApprove: function(data, actions) {
				return actions.order.capture().then(function(details) {
					cartHtml = `<h2>Thank you for your order!</h2><h4>Please check your Paypal email address for receipt.</h4>`;
					document.getElementById("paypalbutton").innerHTML = "";
					document.getElementById("cartcontent").innerHTML = cartHtml;
					localStorage.removeItem('cart');
				});
			},
			onError: function(err) {
				alert("An error processing your payment occurred.");
			}
		}).render('#paypalbutton');
	}	
	
}

drawCart();