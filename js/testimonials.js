// ============================================
// TESTIMONIALS CAROUSEL
// ============================================

class TestimonialsCarousel {
  constructor() {
    this.track = document.getElementById('testimonials-track');
    this.prevBtn = document.getElementById('carousel-prev');
    this.nextBtn = document.getElementById('carousel-next');
    this.indicatorsContainer = document.getElementById('carousel-indicators');
    
    this.currentIndex = 0;
    this.cardsPerView = this.getCardsPerView();
    this.totalSlides = Math.ceil(testimonials.length / this.cardsPerView);
    
    this.init();
  }

  init() {
    this.renderTestimonials();
    this.createIndicators();
    this.setupEventListeners();
    this.updateButtons();
    this.handleResize();
  }

  // Determine how many cards to show based on screen width
  getCardsPerView() {
    const width = window.innerWidth;
    if (width <= 768) return 1;      // Mobile: 1 card
    if (width <= 1024) return 2;     // Tablet: 2 cards
    return 3;                        // Desktop: 3 cards
  }

  // Render star rating
  renderStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += i < rating ? '<span class="star">⭐</span>' : '<span class="star" style="opacity: 0.3;">⭐</span>';
    }
    return stars;
  }

  // Render single testimonial card
  renderTestimonialCard(testimonial) {
    return `
      <div class="testimonial-card">
        <div class="quote-icon">"</div>
        
        <!-- Customer Info -->
        <div class="customer-info">
          <img src="${testimonial.image}" 
               alt="${testimonial.name}" 
               class="customer-photo"
               onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=ffd700&color=1a1a1a&size=100'">
          <div class="customer-details">
            <h4>
              ${testimonial.name}
              ${testimonial.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
            </h4>
            <p class="customer-location">
              📍 ${testimonial.location}
            </p>
          </div>
        </div>

        <!-- Rating -->
        <div class="rating">
          ${this.renderStars(testimonial.rating)}
        </div>

        <!-- Review Text -->
        <p class="review-text">${testimonial.text}</p>

        <!-- Product Image (if available) -->
        ${testimonial.productImage ? `
          <div class="product-showcase">
            <img src="${testimonial.productImage}" 
                 alt="${testimonial.productBought}"
                 onerror="this.style.display='none'">
          </div>
        ` : ''}

        <!-- Footer -->
        <div class="review-footer">
          <div class="product-bought">
            <span>Bought:</span> <strong>${testimonial.productBought}</strong>
          </div>
          <div class="review-date">${testimonial.date}</div>
        </div>
      </div>
    `;
  }

  // Render all testimonials
  renderTestimonials() {
    if (!this.track) {
      console.error('Testimonials track not found');
      return;
    }

    this.track.innerHTML = testimonials
      .map(testimonial => this.renderTestimonialCard(testimonial))
      .join('');
  }

  // Create indicator dots
  createIndicators() {
    if (!this.indicatorsContainer) return;

    this.indicatorsContainer.innerHTML = '';
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'indicator-dot';
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.goToSlide(i));
      this.indicatorsContainer.appendChild(dot);
    }
  }

  // Update active indicator
  updateIndicators() {
    const dots = this.indicatorsContainer.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
  }

  // Move carousel
  moveCarousel() {
    if (!this.track) return;

    const cardWidth = this.track.firstElementChild.offsetWidth;
    const gap = 30; // matches CSS gap
    const moveAmount = (cardWidth + gap) * this.cardsPerView;
    const offset = -(this.currentIndex * moveAmount);

    this.track.style.transform = `translateX(${offset}px)`;
    this.updateIndicators();
    this.updateButtons();
  }

  // Go to specific slide
  goToSlide(index) {
    this.currentIndex = Math.max(0, Math.min(index, this.totalSlides - 1));
    this.moveCarousel();
  }

  // Next slide
  next() {
    if (this.currentIndex < this.totalSlides - 1) {
      this.currentIndex++;
      this.moveCarousel();
    }
  }

  // Previous slide
  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.moveCarousel();
    }
  }

  // Update button states
  updateButtons() {
    if (this.prevBtn) {
      this.prevBtn.disabled = this.currentIndex === 0;
    }
    if (this.nextBtn) {
      this.nextBtn.disabled = this.currentIndex >= this.totalSlides - 1;
    }
  }

  // Setup event listeners
  setupEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Touch/swipe support for mobile
    this.setupTouchEvents();
  }

  // Setup touch events for mobile swipe
  setupTouchEvents() {
    if (!this.track) return;

    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    this.track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });

    this.track.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
    });

    this.track.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;

      const diff = startX - currentX;
      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    });
  }

  // Handle window resize
  handleResize() {
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const newCardsPerView = this.getCardsPerView();
        if (newCardsPerView !== this.cardsPerView) {
          this.cardsPerView = newCardsPerView;
          this.totalSlides = Math.ceil(testimonials.length / this.cardsPerView);
          this.currentIndex = 0;
          this.createIndicators();
          this.moveCarousel();
        }
      }, 250);
    });
  }

  // Calculate average rating (for stats display)
  static calculateAverageRating() {
    if (testimonials.length === 0) return 0;
    const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
    return (sum / testimonials.length).toFixed(1);
  }

  // Update stats dynamically
  static updateStats() {
    const avgRating = TestimonialsCarousel.calculateAverageRating();
    const totalCustomers = testimonials.length;
    const fiveStarReviews = testimonials.filter(t => t.rating === 5).length;
    const satisfactionRate = Math.round((fiveStarReviews / totalCustomers) * 100);

    // Update stat values if elements exist
    const statValues = document.querySelectorAll('.stat-value');
    if (statValues.length >= 3) {
      statValues[0].textContent = `${totalCustomers * 10}+`;
      statValues[1].textContent = avgRating;
      statValues[2].textContent = `${satisfactionRate}%`;
    }
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const testimonialsCarousel = new TestimonialsCarousel();
  TestimonialsCarousel.updateStats();
});

