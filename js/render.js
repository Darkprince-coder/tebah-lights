const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const searchResultsInfo = document.getElementById('search-results-info');

let allProducts = products; // From products.js
let filteredProducts = products;

// Calculate discount percentage
function calculateDiscount(originalPrice, currentPrice) {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Search products function
function searchProducts(searchTerm) {
  const term = searchTerm.toLowerCase().trim();
  
  if (!term) {
    return allProducts;
  }
  
  return allProducts.filter(product => {
    // Search in product name
    const nameMatch = product.name.toLowerCase().includes(term);
    
    // Search in features
    const featuresMatch = product.feature && 
      product.feature.some(feature => feature.toLowerCase().includes(term));
    
    // Search in badge
    const badgeMatch = product.badge && product.badge.toLowerCase().includes(term);
    
    return nameMatch || featuresMatch || badgeMatch;
  });
}

// Render products with discount badges and search
function renderProduct(items, searchTerm = '') {
  productGrid.innerHTML = '';
  
  // Update search results info
  if (searchResultsInfo) {
    if (searchTerm) {
      searchResultsInfo.innerHTML = `
        Found <strong>${items.length}</strong> result${items.length !== 1 ? 's' : ''} 
        for "<strong>${searchTerm}</strong>"
      `;
    } else {
      searchResultsInfo.innerHTML = `Showing <strong>${items.length}</strong> product${items.length !== 1 ? 's' : ''}`;
    }
  }
  
  // Show no results message
  if (items.length === 0) {
    productGrid.innerHTML = `
      <div class="no-results-message">
        <div class="no-results-icon">🔍</div>
        <h3>No products found</h3>
        <p>We couldn't find any products matching "<strong>${searchTerm}</strong>"</p>
        <p style="color: #999; font-size: 0.95em;">Try different keywords or browse all products</p>
        <button class="clear-search-btn" onclick="clearSearch()">Show All Products</button>
      </div>
    `;
    return;
  }

  items.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    // Calculate discount if applicable
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount ? calculateDiscount(product.originalPrice, product.price) : 0;
    
    // Highlight search term in product name
    let displayName = product.name;
    if (searchTerm) {
      const regex = new RegExp(`(${searchTerm})`, 'gi');
      displayName = product.name.replace(regex, '<span class="highlight">$1</span>');
    }

    // Add coming-soon class if needed
if (product.status === 'coming-soon') {
  card.classList.add('coming-soon');
}

card.innerHTML = `
  ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
  
  ${product.status === 'coming-soon' ? `
    <div class="coming-soon-overlay">
      <div class="coming-soon-badge">
        <span class="coming-soon-icon">🔜</span>
        <span>Coming Soon</span>
      </div>
      <button class="notify-btn-small" onclick="notifyMe('${product.name}')">
        🔔 Notify Me
      </button>
    </div>
  ` : ''}
  
  <div class="product-image-container">
    ${hasDiscount ? `<span class="discount-badge">-${discountPercent}% OFF</span>` : ''}
    <img src="${product.image}" alt="${product.name}" />
  </div>
  
  <div class="product-content">
    <h2>${displayName}</h2>
    
    ${product.feature ? `
      <div class="product-features">
        ${product.feature.map(f => `<span class="feature-tag">${f}</span>`).join('')}
      </div>
    ` : ''}
    
    <div class="product-price-section">
      <div class="price-with-discount">
        <div style="display: flex; align-items: baseline; gap: 8px;">
          <p class="product-price">Ksh ${product.price.toLocaleString()}</p>
          ${hasDiscount ? `<span class="original-price">Ksh ${product.originalPrice.toLocaleString()}</span>` : ''}
        </div>
      </div>
      
      ${product.rating && product.status !== 'coming-soon' ? `
        <div class="product-rating">
          ${'⭐'.repeat(product.rating)} 
          <span class="rating-count">(${product.reviewCount || 0})</span>
        </div>
      ` : ''}
    </div>
    
    <button class="addbtn"
      data-id="${product.Id}"
      data-name="${product.name}"
      data-price="${product.price}"
      data-image="${product.image}"
      ${product.status === 'coming-soon' ? 'disabled' : ''}>
      ${product.status === 'coming-soon' ? 'Not Available Yet 🔜' : 'Add To Cart 🛒'}
    </button>
  </div>
`;

    productGrid.appendChild(card);

    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      // Don't open modal if clicking buttons
      if (e.target.tagName === 'BUTTON') {
        return;
      }
      openProductModal(product);
    });
  });



  // Re-apply animation observer
  const productCards = document.querySelectorAll('.product-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1
  });

  productCards.forEach(card => {
    observer.observe(card);
  });
}

// Clear search function
function clearSearch() {
  if (searchInput) {
    searchInput.value = '';
  }
  filteredProducts = allProducts;
  renderProduct(filteredProducts);
}

// Event listener for search input
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value;
    filteredProducts = searchProducts(searchTerm);
    renderProduct(filteredProducts, searchTerm);
  });
}

  // Notify Me function for coming soon products
function notifyMe(productName) {
  const phone = prompt(`Enter your WhatsApp number to get notified when "${productName}" is available:\n\n(Format: 07xxxxxxxx or 2547xxxxxxxx)`);
  
  if (phone && phone.trim()) {
    const businessNumber = '254758057507'; // Your number
    const message = `Hi Tebah Lights! 👋\n\nI'm interested in "${productName}" and would like to be notified when it's available.\n\nMy contact: ${phone}\n\nThank you!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${businessNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    alert('Thank you! We\'ll notify you when this product is available 💡');
  }
}

// Initial render
renderProduct(filteredProducts);