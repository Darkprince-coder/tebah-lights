// Create and inject modal in html
function createModal() {
  const modalHTML = `
    <div id="productModal" class="modal">
      <div class="modal-content">
        <span class="close">&times;</span>
        <div class="modal-body">
          <div class="modal-image">
            <img id="modalImage" class="modalImage" src="" alt="">
          </div>
          <div class="modal-details">
            <h2 id="modalTitle"></h2>
            <p id="modalPrice"></p>
            <div id="modalDescription"></div>
            <div id="modalFeatures"></div>
            <button id="modal-add-to-cart" class="addbtn">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  setupModalHandlers();
}

// Set up modal handlers
function setupModalHandlers() {
  const modal = document.getElementById('productModal');
  const closebtn = document.querySelector('.close');
  const modalAddToCartBtn = document.getElementById('modal-add-to-cart');
  
  // Close modal when X is clicked
  if (closebtn) {
    closebtn.addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  }
  
  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });
  
  // Function to open modal with product data
window.openProductModal = function(product) {
  // Fill in the modal with product data
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDescription = document.getElementById('modalDescription');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalAddToCartBtn = document.getElementById('modal-add-to-cart');
  const modalBody = document.querySelector('.modal-body');
  
  // Remove existing coming soon badge if any
  const existingBadge = modalBody?.querySelector('.modal-coming-soon-badge');
  if (existingBadge) existingBadge.remove();
  
  // Add coming soon badge if applicable
  if (product.status === 'coming-soon' && modalBody) {
    const badge = document.createElement('div');
    badge.className = 'modal-coming-soon-badge';
    badge.innerHTML = `
      <span style="font-size: 1.5em;">🔜</span>
      <span>Coming Soon - Not Available Yet</span>
    `;
    modalBody.insertBefore(badge, modalBody.firstChild);
  }
  
  if (modalImage) {
    modalImage.src = product.image || '';
    modalImage.alt = product.name || '';
  }
  
  if (modalTitle) modalTitle.textContent = product.name || '';
  
  // Show price or "Coming Soon" message
  if (modalPrice) {
    if (product.status === 'coming-soon') {
      modalPrice.innerHTML = `
        <span style="text-decoration: line-through; color: #9ca3af;">Ksh ${product.price ? product.price.toLocaleString() : '0'}</span>
        <span style="color: #ffa500; display: block; font-size: 0.9em; margin-top: 5px;">Price available when launched</span>
      `;
    } else {
      modalPrice.textContent = `Ksh ${product.price ? product.price.toLocaleString() : '0.00'}`;
    }
  }
  
  if (modalDescription) modalDescription.textContent = product.Description || '';
  
  // Handle features
  if (modalFeatures && product.features) {
    if (Array.isArray(product.features)) {
      modalFeatures.innerHTML = '<h3>Features:</h3><ul>' + 
        product.features.map(f => `<li>${f}</li>`).join('') + 
        '</ul>';
    } else {
      modalFeatures.textContent = product.features;
    }
  }
  
  // Update button for coming soon products
  if (modalAddToCartBtn) {
    modalAddToCartBtn.dataset.id = product.Id;
    modalAddToCartBtn.dataset.name = product.name;
    modalAddToCartBtn.dataset.price = product.price;
    modalAddToCartBtn.dataset.image = product.image || '';
    
    if (product.status === 'coming-soon') {
      modalAddToCartBtn.disabled = true;
      modalAddToCartBtn.textContent = 'Not Available Yet 🔜';
      modalAddToCartBtn.style.background = 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)';
      modalAddToCartBtn.style.color = '#6b7280';
      modalAddToCartBtn.style.cursor = 'not-allowed';
      modalAddToCartBtn.style.opacity = '0.7';
    } else {
      modalAddToCartBtn.disabled = false;
      modalAddToCartBtn.textContent = 'Add To Cart 🛒';
      modalAddToCartBtn.style.background = 'linear-gradient(135deg, #ffd700 0%, #ffb800 100%)';
      modalAddToCartBtn.style.color = '#1a1a1a';
      modalAddToCartBtn.style.cursor = 'pointer';
      modalAddToCartBtn.style.opacity = '1';
    }
  }
  
  // Show the modal
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'static';
};
}

// Create modal when page loads
document.addEventListener('DOMContentLoaded', () => {
  createModal();
});


