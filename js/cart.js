class shoppingCart{

constructor(){
  this.cart = this.loadCart()
  this.cartCount = document.querySelector('.cart-count')
  this.cartModal = document.getElementById('cart-modal')
  this.checkoutModal = document.getElementById('checkout-modal')
  
  this.init()
}

init(){
  this.updateCartDisplay();
  this.setUpEventListeners();
  this.setupCheckoutForm();
}

//load cart items from localstorage
loadCart(){
  try{
    const savedCart = localStorage.getItem('shoppingCart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch(error){
    console.log('Error loading cart:', error)
    return []
  }
}

//save cart items to localstorage
saveCart(){
  try{
    localStorage.setItem('shoppingCart', JSON.stringify(this.cart));
    this.updateCartDisplay()
  } catch(error){
    console.log('error saving to cart', error)
  }
}

//add items to cart
addToCart(product){
  const existingItem = this.cart.find(item => item.id === product.id);

  if(existingItem){
    existingItem.quantity += 1;
  } else{
    this.cart.push({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image: product.image || '',
      quantity: 1
    });
  }

  this.saveCart()
  this.showNotification(`${product.name} added to cart`);
}

removeFromCart(productId){
  this.cart = this.cart.filter(item => item.id !== productId);
  this.saveCart();
  this.renderCart();
}

updateQuantity(productId, newQuantity){
  const item = this.cart.find(item => item.id === productId);

  if(item){
    if(newQuantity <= 0){
      this.removeFromCart(productId)
    } else {
      item.quantity = newQuantity;
      this.saveCart();
      this.renderCart()
    }
  }
}

calculateTotal(){
  return this.cart.reduce((total, item) =>{
    return total + (item.price * item.quantity);
  }, 0);
}

updateCartDisplay(){
  const totalItems = this.cart.reduce((sum, item) =>
    sum + item.quantity, 0
  );
   
  if(this.cartCount) {
    this.cartCount.textContent = totalItems;
    this.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

renderCart() {
  const cartContainer = document.getElementById('cart-items')
  const cartTotal = document.getElementById('cart-total')
  const emptyCartMessage = document.getElementById('empty-cart-message')
  const checkoutBtn = document.getElementById('checkout-btn')

  if(!cartContainer){
    console.log('container not found')
    return;
  } 
  
  cartContainer.innerHTML = '';
  
  if(this.cart.length === 0){
    if(emptyCartMessage) emptyCartMessage.style.display = 'block';
    if(checkoutBtn) checkoutBtn.style.display = 'none';
    if(cartTotal) cartTotal.textContent = '0.00';
    return
  } 
  
  if(emptyCartMessage) emptyCartMessage.style.display = 'none';
  if(checkoutBtn) checkoutBtn.style.display = 'block';
  
  this.cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p class="cart-item-price">Ksh ${item.price.toLocaleString()}</p>
      </div>
      <div class="cart-item-quantity">
        <button data-id="${item.id}" class="qty-btn-minus qty-btn">-</button> 
        <span class="qty-value">${item.quantity}</span>
        <button data-id="${item.id}" class="qty-btn-plus qty-btn">+</button>
      </div>
      <div class="cart-item-total">
        Ksh ${(item.price * item.quantity).toLocaleString()}
      </div>
      <button data-id="${item.id}" class="remove-btn">
        <span>🗑️</span>
      </button>   
    `;
    cartContainer.appendChild(cartItem)
  });

  const total = this.calculateTotal();
  if(cartTotal){
    cartTotal.textContent = total.toLocaleString();
  }

  this.attachCartItemListeners();
}

setUpEventListeners(){
  const cartBtn = document.getElementById('cartBtn');
  if(cartBtn) {
    cartBtn.addEventListener('click', () => this.openCart())
  }

  const closeCart = document.getElementById('close-cart')
  if(closeCart){
    closeCart.addEventListener('click', () => this.closeCart())
  }

  const checkoutbtn = document.getElementById('checkout-btn')
  if(checkoutbtn) {
    checkoutbtn.addEventListener('click', () => this.openCheckoutForm())
  }

  if(this.cartModal){
    this.cartModal.addEventListener('click', (e) => {
      if (e.target === this.cartModal){
        this.closeCart();
      }
    });
  }
}

attachCartItemListeners(){
  document.querySelectorAll('.qty-btn-plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.target.dataset.id);
      const item = this.cart.find(item => item.id === productId);

      if(item) {
        this.updateQuantity(productId, item.quantity + 1);
      }
    })
  });

  document.querySelectorAll('.qty-btn-minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.target.dataset.id);
      const item = this.cart.find(item => item.id === productId);

      if(item) {
        this.updateQuantity(productId, item.quantity - 1);
      }
    })
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.target.closest('.remove-btn').dataset.id);
      this.removeFromCart(productId);
    });
  });
}

openCart(){
  if(this.cartModal){
    this.cartModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'static';
  } 
  this.renderCart()
}

closeCart(){
  if(this.cartModal){
    this.cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Open checkout form instead of direct WhatsApp
openCheckoutForm(){
  if(this.cart.length === 0) {
    alert('Your cart is empty')
    return
  }

  // Close cart modal
  this.closeCart();

  // Populate checkout summary
  this.updateCheckoutSummary();

  // Open checkout modal
  if(this.checkoutModal){
    this.checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'static';
  }
}

//Update checkout summary
updateCheckoutSummary(){
  const summaryContainer = document.getElementById('checkout-summary');
  if(!summaryContainer) return;

  const total = this.calculateTotal();
  const deliveryFee = this.getDeliveryFee();

  let html = '';
  this.cart.forEach(item => {
    html += `
      <div class="summary-item">
        <span>${item.name} × ${item.quantity}</span>
        <span>Ksh ${(item.price * item.quantity).toLocaleString()}</span>
      </div>
    `;
  });

  html += `
    <div class="summary-item">
      <span>Subtotal</span>
      <span>Ksh ${total.toLocaleString()}</span>
    </div>
    <div class="summary-item">
      <span>Delivery Fee</span>
      <span id="delivery-fee-display">Ksh ${deliveryFee.toLocaleString()}</span>
    </div>
    <div class="summary-item total">
      <span>Total</span>
      <span id="total-display">Ksh ${(total + deliveryFee).toLocaleString()}</span>
    </div>
  `;

  summaryContainer.innerHTML = html;
}

getDeliveryFee(){
  const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked');
  
  if(!deliveryMethod) return 0;
  
  // Set delivery fees based on method
  const fees = {
    'home': 500,      // Nairobi delivery
    'kimana': 0,      // Within Kimana - FREE
    'pickup': 0       // Store pickup - FREE
  };
  
  return fees[deliveryMethod.value] || 0;
}

// NEW: Setup checkout form
setupCheckoutForm(){
  const checkoutForm = document.getElementById('checkout-form');
  const closeCheckoutBtn = document.getElementById('close-checkout-modal');

  // Close checkout modal
  if(closeCheckoutBtn){
    closeCheckoutBtn.addEventListener('click', () => {
      this.checkoutModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  // Close on background click
  if(this.checkoutModal){
    this.checkoutModal.addEventListener('click', (e) => {
      if(e.target === this.checkoutModal){
        this.checkoutModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Handle delivery method change
  document.querySelectorAll('input[name="deliveryMethod"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const deliveryAddressSection = document.getElementById('delivery-address-section');
      const addressField = document.getElementById('address');
      const areaField = document.getElementById('area');

      // Hide address section only for store pickup
if(e.target.value === 'pickup'){
  deliveryAddressSection.style.display = 'none';
  addressField.required = false;
  areaField.required = false;
} else {
  // Show address for both 'home' and 'kimana' delivery
  deliveryAddressSection.style.display = 'block';
  addressField.required = true;
  areaField.required = true;
}
      // Update delivery fee
      this.updateCheckoutSummary();
    });
  });

  // Handle form submission
  if(checkoutForm){
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.processCheckout();
    });
  }
}

// NEW: Process checkout with form data
processCheckout(){
  const formData = new FormData(document.getElementById('checkout-form'));
  
  // Get form values
  const customerData = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    phone: formData.get('phone'),
    email: formData.get('email') || 'Not provided',
    deliveryMethod: formData.get('deliveryMethod'),
    address: formData.get('address') || 'Store Pickup',
    area: formData.get('area') || 'N/A',
    city: formData.get('city') || 'Nairobi',
    paymentMethod: formData.get('paymentMethod'),
    notes: formData.get('notes') || 'None'
  };

  // Build WhatsApp message with customer details
  const businessNumber = '254758057507';
  const total = this.calculateTotal();
  const deliveryFee = this.getDeliveryFee();
  const grandTotal = total + deliveryFee;

  let message = '🛍️ *NEW ORDER FROM TEBAH LIGHTS*\n\n';
  
  // Customer Information
  message += '👤 *CUSTOMER DETAILS*\n';
  message += `Name: ${customerData.firstName} ${customerData.lastName}\n`;
  message += `Phone: ${customerData.phone}\n`;
  message += `Email: ${customerData.email}\n\n`;
  
  // Delivery Information
  message += '🚚 *DELIVERY INFORMATION*\n';
const deliveryMethodNames = {
  'home': '🏠 Home Delivery (Nairobi)',
  'kimana': '🏘️ Kimana',
  'pickup': '🏪 Store Pickup'
};
message += `Method: ${deliveryMethodNames[customerData.deliveryMethod] || customerData.deliveryMethod}\n`;
  if(customerData.deliveryMethod !== 'pickup'){
    message += `Address: ${customerData.address}\n`;
    message += `Area: ${customerData.area}, ${customerData.city}\n`;
  }
  message += '\n';

  // Products
  message += '📦 *ORDER ITEMS*\n';
  this.cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name}\n`;
    message += `   Qty: ${item.quantity} × Ksh ${item.price.toLocaleString()} = Ksh ${(item.quantity * item.price).toLocaleString()}\n`;
  });
  message += '\n';

  // Payment & Total
  message += '💳 *PAYMENT DETAILS*\n';
  message += `Method: ${this.getPaymentMethodName(customerData.paymentMethod)}\n`;
  message += `Subtotal: Ksh ${total.toLocaleString()}\n`;
  message += `Delivery Fee: Ksh ${deliveryFee.toLocaleString()}\n`;
  message += `*TOTAL: Ksh ${grandTotal.toLocaleString()}*\n\n`;

  // Additional Notes
  if(customerData.notes !== 'None'){
    message += '📝 *ADDITIONAL NOTES*\n';
    message += `${customerData.notes}\n\n`;
  }

  message += '---\n';
  message += '💡 Order from Tebah Lights - Premium Lighting Solutions';

  // Encode and send to WhatsApp
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${businessNumber}?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(whatsappURL, '_blank');

  // Show success message
  this.showNotification('Order sent! We\'ll contact you shortly 💡');

  // Close modal and clear cart
  setTimeout(() => {
    this.checkoutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    this.clearCart();
  }, 1000);
}

// NEW: Get payment method display name
getPaymentMethodName(method){
  const methods = {
    'mpesa': '📱 M-Pesa',
    'cod': '💵 Cash on Delivery',
    'bank': '🏦 Bank Transfer'
  };
  return methods[method] || method;
}

clearCart(){
  this.cart = [];
  this.saveCart();
  this.renderCart();
}

showNotification(message){
  const notification = document.createElement('div');
  notification.className = 'cart-notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('show')
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000)
}
}

let cart;
document.addEventListener('DOMContentLoaded', () => {
  cart = new shoppingCart();

  document.addEventListener('click', function(e) {
    if(e.target.classList.contains('addbtn')){  
      const productData = {
        id: parseInt(e.target.dataset.id),
        name: e.target.dataset.name,
        price: parseFloat(e.target.dataset.price),
        image: e.target.dataset.image
      };
      
      cart.addToCart(productData)
    }
  })
});