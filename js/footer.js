// ============================================
// FOOTER FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // FEEDBACK MODAL HANDLERS
  // ============================================
  
  const feedbackBtn = document.getElementById('feedback-btn');
  const feedbackModal = document.getElementById('feedback-modal');
  const feedbackCloseBtn = document.getElementById('feedback-close');
  const feedbackForm = document.getElementById('feedback-form');
  
  // Open feedback modal
  if (feedbackBtn) {
    feedbackBtn.addEventListener('click', () => {
      feedbackModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'static';
    });
  }
  
  // Close feedback modal
  if (feedbackCloseBtn) {
    feedbackCloseBtn.addEventListener('click', () => {
      feedbackModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }
  
  // Close modal when clicking outside
  if (feedbackModal) {
    feedbackModal.addEventListener('click', (e) => {
      if (e.target === feedbackModal) {
        feedbackModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }
  
  // ============================================
  // RATING STARS FUNCTIONALITY
  // ============================================
  
  const ratingStars = document.querySelectorAll('.rating-star');
  const ratingInput = document.getElementById('feedback-rating');
  
  ratingStars.forEach(star => {
    star.addEventListener('click', function() {
      const rating = this.getAttribute('data-rating');
      ratingInput.value = rating;
      
      // Update star display
      ratingStars.forEach(s => {
        const starRating = s.getAttribute('data-rating');
        if (starRating <= rating) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    });
    
    // Hover effect
    star.addEventListener('mouseenter', function() {
      const rating = this.getAttribute('data-rating');
      ratingStars.forEach(s => {
        const starRating = s.getAttribute('data-rating');
        if (starRating <= rating) {
          s.style.color = '#ffd700';
        } else {
          s.style.color = '#d1d5db';
        }
      });
    });
  });
  
  // Reset stars on mouse leave
  const ratingContainer = document.getElementById('rating-stars');
  if (ratingContainer) {
    ratingContainer.addEventListener('mouseleave', function() {
      const currentRating = ratingInput.value;
      ratingStars.forEach(s => {
        const starRating = s.getAttribute('data-rating');
        if (currentRating && starRating <= currentRating) {
          s.style.color = '#ffd700';
        } else {
          s.style.color = '#d1d5db';
        }
      });
    });
  }
  
  // ============================================
  // FEEDBACK FORM SUBMISSION
  // ============================================
  
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('feedback-name').value;
      const phone = document.getElementById('feedback-phone').value;
      const email = document.getElementById('feedback-email').value || 'Not provided';
      const type = document.getElementById('feedback-type').value;
      const rating = document.getElementById('feedback-rating').value;
      const message = document.getElementById('feedback-message').value;
      
      // Validate rating
      if (!rating) {
        alert('Please select a rating!');
        return;
      }
      
      // Build WhatsApp message
      const businessNumber = '254758057507';
      
      let whatsappMessage = '📝 *CUSTOMER FEEDBACK - TEBAH LIGHTS*\n\n';
      whatsappMessage += '👤 *CUSTOMER DETAILS*\n';
      whatsappMessage += `Name: ${name}\n`;
      whatsappMessage += `Phone: ${phone}\n`;
      whatsappMessage += `Email: ${email}\n\n`;
      
      whatsappMessage += '💬 *FEEDBACK DETAILS*\n';
      whatsappMessage += `Type: ${type.charAt(0).toUpperCase() + type.slice(1)}\n`;
      whatsappMessage += `Rating: ${'⭐'.repeat(parseInt(rating))} (${rating}/5)\n\n`;
      
      whatsappMessage += '📄 *MESSAGE*\n';
      whatsappMessage += `${message}\n\n`;
      
      whatsappMessage += '---\n';
      whatsappMessage += `Sent: ${new Date().toLocaleString()}\n`;
      whatsappMessage += '💡 Tebah Lights Feedback System';
      
      // Encode and open WhatsApp
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappURL = `https://wa.me/${businessNumber}?text=${encodedMessage}`;
      
      window.open(whatsappURL, '_blank');
      
      // Show success message
      alert('✅ Thank you for your feedback! Opening WhatsApp...');
      
      // Close modal and reset form
      feedbackModal.classList.remove('active');
      document.body.style.overflow = 'auto';
      feedbackForm.reset();
      
      // Reset rating stars
      ratingStars.forEach(s => s.classList.remove('active'));
      ratingInput.value = '';
    });
  }
  
  // ============================================
  // NEWSLETTER FORM SUBMISSION
  // ============================================
  
  const newsletterForm = document.getElementById('newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = newsletterForm.querySelector('input[type="email"]').value;
      
      // Send to WhatsApp
      const businessNumber = '254758057507';
      const message = `📧 *NEWSLETTER SUBSCRIPTION*\n\nEmail: ${email}\n\nRequests to subscribe to Tebah Lights newsletter.\n\nDate: ${new Date().toLocaleString()}`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${businessNumber}?text=${encodedMessage}`;
      
      window.open(whatsappURL, '_blank');
      
      // Show success message
      alert('✅ Thanks for subscribing! We\'ll keep you updated on new products and offers.');
      newsletterForm.reset();
    });
  }
  
  // ============================================
  // SMOOTH SCROLL FOR FOOTER LINKS
  // ============================================
  
  document.querySelectorAll('.footer-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // ============================================
  // FLOATING BUTTONS VISIBILITY ON SCROLL
  // ============================================
  
  const floatingWhatsapp = document.querySelector('.floating-whatsapp');
  const floatingFeedback = document.querySelector('.floating-feedback');
  
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Show buttons after scrolling down 300px
    if (scrollTop > 300) {
      if (floatingWhatsapp) floatingWhatsapp.style.opacity = '1';
      if (floatingFeedback) floatingFeedback.style.opacity = '1';
    } else {
      if (floatingWhatsapp) floatingWhatsapp.style.opacity = '0.7';
      if (floatingFeedback) floatingFeedback.style.opacity = '0.7';
    }
    
    lastScrollTop = scrollTop;
  });
  
  // ============================================
  // CURRENT YEAR IN COPYRIGHT
  // ============================================
  
  const copyrightElement = document.querySelector('.copyright');
  if (copyrightElement) {
    const currentYear = new Date().getFullYear();
    copyrightElement.innerHTML = copyrightElement.innerHTML.replace('2024', currentYear);
  }
  
  // ============================================
  // SOCIAL LINK ANALYTICS (Optional)
  // ============================================
  
  document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', function() {
      const platform = this.getAttribute('aria-label');
      console.log(`User clicked ${platform} link`);
      // Add analytics tracking here if needed
    });
  });
  
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format phone number for WhatsApp
function formatPhoneForWhatsApp(phone) {
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '');
  
  // Add country code if not present
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1);
  } else if (!cleaned.startsWith('254')) {
    cleaned = '254' + cleaned;
  }
  
  return cleaned;
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================================
// KEYBOARD SHORTCUTS (Optional Enhancement)
// ============================================

document.addEventListener('keydown', function(e) {
  // Press 'F' to open feedback modal
  if (e.key === 'f' && e.ctrlKey) {
    e.preventDefault();
    document.getElementById('feedback-btn').click();
  }
  
  // Press 'ESC' to close feedback modal
  if (e.key === 'Escape') {
    const feedbackModal = document.getElementById('feedback-modal');
    if (feedbackModal.classList.contains('active')) {
      feedbackModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }
});