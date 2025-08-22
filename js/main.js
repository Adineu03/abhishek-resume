// Portfolio data structure mapping categories to their images
const portfolioData = {
  banner: [
    { src: 'portfolio_images/Banner/banner1.jpeg', alt: 'Banner Design 1' },
    { src: 'portfolio_images/Banner/banner2.jpeg', alt: 'Banner Design 2' }
  ],
  brochure: [
    { src: 'portfolio_images/Brochure/brochure1.jpeg', alt: 'Brochure Design 1' }
  ],
  dangler: [
    { src: 'portfolio_images/Dangler/dangler1.jpeg', alt: 'Dangler Design 1' }
  ],
  illustrator: [
    { src: 'portfolio_images/Illustrator_design/id1.jpeg', alt: 'Illustrator Design 1' },
    { src: 'portfolio_images/Illustrator_design/id2.jpeg', alt: 'Illustrator Design 2' },
    { src: 'portfolio_images/Illustrator_design/id3.jpeg', alt: 'Illustrator Design 3' }
  ],
  letterhead: [
    { src: 'portfolio_images/Letterhead/letterhead1.jpeg', alt: 'Letterhead Design 1' }
  ],
  logo: [
    { src: 'portfolio_images/Logo/logo1.jpeg', alt: 'Logo Design 1' },
    { src: 'portfolio_images/Logo/logo2.jpeg', alt: 'Logo Design 2' },
    { src: 'portfolio_images/Logo/logo4.jpeg', alt: 'Logo Design 3' },
    { src: 'portfolio_images/Logo/logo5.jpeg', alt: 'Logo Design 4' }
  ],
  packaging: [
    { src: 'portfolio_images/Packaging/packaging1.jpeg', alt: 'Packaging Design 1' },
    { src: 'portfolio_images/Packaging/packaging2.jpeg', alt: 'Packaging Design 2' }
  ],
  photoshop: [
    { src: 'portfolio_images/Photoshop_design/pd1.jpeg', alt: 'Photoshop Design 1' },
    { src: 'portfolio_images/Photoshop_design/pd2.jpeg', alt: 'Photoshop Design 2' },
    { src: 'portfolio_images/Photoshop_design/pd3.jpeg', alt: 'Photoshop Design 3' },
    { src: 'portfolio_images/Photoshop_design/pd4.jpeg', alt: 'Photoshop Design 4' },
    { src: 'portfolio_images/Photoshop_design/pd5.jpeg', alt: 'Photoshop Design 5' }
  ],
  poster: [
    { src: 'portfolio_images/Poster/poster1.jpeg', alt: 'Poster Design 1' },
    { src: 'portfolio_images/Poster/poster2.jpeg', alt: 'Poster Design 2' },
    { src: 'portfolio_images/Poster/poster3.jpeg', alt: 'Poster Design 3' }
  ],
  visiting_card: [
    { src: 'portfolio_images/Visiting_card/vc1.jpeg', alt: 'Visiting Card Design 1' }
  ]
};

// Category display names
const categoryNames = {
  banner: 'Banner Design',
  brochure: 'Brochure Design',
  dangler: 'Dangler Design',
  illustrator: 'Illustrator Design',
  letterhead: 'Letterhead Design',
  logo: 'Logo Design',
  packaging: 'Packaging Design',
  photoshop: 'Photoshop Design',
  poster: 'Poster Design',
  visiting_card: 'Visiting Card Design'
};

class PortfolioWebsite {
  constructor() {
    this.init();
  }

  init() {
    this.initNavigation();
    this.initPortfolio();
    this.initModal();
    this.initContactForm();
    this.initScrollEffects();
    this.initSkillBars();
    this.initSmoothScrolling();
  }

  // Navigation functionality
  initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
      });
    });

    // Navbar scroll effect
    this.initNavbarScroll();

    // Active link highlighting
    this.initActiveLinks();
  }

  initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }

      lastScrollY = currentScrollY;
    });
  }

  initActiveLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateActiveLink = () => {
      const scrollPos = window.scrollY + 100;

      sections.forEach(section => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Run on load
  }

  // Portfolio functionality
  initPortfolio() {
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    portfolioCards.forEach(card => {
      card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        this.openPortfolioModal(category);
      });
    });
  }

  openPortfolioModal(category) {
    const modal = document.getElementById('portfolioModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalGallery = document.getElementById('modalGallery');

    if (!modal || !modalTitle || !modalGallery) return;

    // Set modal title
    modalTitle.textContent = categoryNames[category] || 'Portfolio';

    // Show loading state
    modalGallery.innerHTML = this.createLoadingState();

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Simulate loading delay for better UX
    setTimeout(() => {
      this.loadGalleryImages(category, modalGallery);
    }, 300);
  }

  createLoadingState() {
    return `
      <div class="gallery-loading">
        <div class="spinner"></div>
        <p>Loading gallery...</p>
      </div>
    `;
  }

  loadGalleryImages(category, container) {
    const images = portfolioData[category] || [];

    if (images.length === 0) {
      container.innerHTML = this.createEmptyGallery();
      return;
    }

    const galleryHTML = `
      <div class="gallery-grid">
        ${images.map(image => this.createGalleryItem(image)).join('')}
      </div>
    `;

    container.innerHTML = galleryHTML;

    // Add click listeners for image zoom
    this.initImageZoom();
  }

  createGalleryItem(image) {
    return `
      <div class="gallery-item" data-src="${image.src}">
        <img src="${image.src}" alt="${image.alt}" loading="lazy">
      </div>
    `;
  }

  createEmptyGallery() {
    return `
      <div class="empty-gallery">
        <i class="fas fa-images"></i>
        <h4>No Images Available</h4>
        <p>Images for this category will be available soon.</p>
      </div>
    `;
  }

  initImageZoom() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          this.showImageZoom(img.src, img.alt);
        }
      });
    });
  }

  showImageZoom(src, alt) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay active';

    // Create zoomed image
    const zoomedContainer = document.createElement('div');
    zoomedContainer.className = 'gallery-item zoomed';
    
    const zoomedImg = document.createElement('img');
    zoomedImg.src = src;
    zoomedImg.alt = alt;
    
    zoomedContainer.appendChild(zoomedImg);
    
    // Add to body
    document.body.appendChild(overlay);
    document.body.appendChild(zoomedContainer);

    // Close on overlay click
    const closeZoom = () => {
      overlay.remove();
      zoomedContainer.remove();
    };

    overlay.addEventListener('click', closeZoom);
    
    // Close on Escape key
    const handleKeydown = (e) => {
      if (e.key === 'Escape') {
        closeZoom();
        document.removeEventListener('keydown', handleKeydown);
      }
    };
    
    document.addEventListener('keydown', handleKeydown);
  }

  // Modal functionality
  initModal() {
    const modal = document.getElementById('portfolioModal');
    const closeBtn = modal?.querySelector('.close');

    // Close modal on close button click
    closeBtn?.addEventListener('click', () => {
      this.closeModal();
    });

    // Close modal on overlay click
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        this.closeModal();
      }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('active')) {
        this.closeModal();
      }
    });
  }

  closeModal() {
    const modal = document.getElementById('portfolioModal');
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Contact form functionality
  initContactForm() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleContactSubmit(contactForm);
      });
    }
  }

  handleContactSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
      this.showFormSuccess();
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  }

  showFormSuccess() {
    // Create and show success message
    const successMsg = document.createElement('div');
    successMsg.className = 'alert alert-success';
    successMsg.innerHTML = `
      <i class="fas fa-check-circle"></i>
      Thank you for your message! I'll get back to you soon.
    `;

    const contactSection = document.querySelector('.contact-form');
    contactSection.insertBefore(successMsg, contactSection.firstChild);

    // Remove success message after 5 seconds
    setTimeout(() => {
      successMsg.remove();
    }, 5000);
  }

  // Scroll effects
  initScrollEffects() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
    });
  }

  // Skill bars animation
  initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkillBars = () => {
      skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && !bar.classList.contains('animated')) {
          bar.classList.add('animated');
          const width = bar.style.width;
          bar.style.width = '0%';
          
          setTimeout(() => {
            bar.style.width = width;
          }, 200);
        }
      });
    };

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Run on load
  }

  // Smooth scrolling
  initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // Utility functions
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Additional utility functions for enhanced user experience
function addLoadingStates() {
  // Add loading class to images as they load
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    if (!img.complete) {
      img.classList.add('loading');
      
      img.addEventListener('load', () => {
        img.classList.remove('loading');
      });
      
      img.addEventListener('error', () => {
        img.classList.remove('loading');
        img.classList.add('error');
      });
    }
  });
}

function initParallaxEffect() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  const updateParallax = () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
      const rate = scrolled * -0.5;
      element.style.transform = `translateY(${rate}px)`;
    });
  };

  window.addEventListener('scroll', updateParallax);
}

function initTypewriter() {
  const typewriterElements = document.querySelectorAll('[data-typewriter]');
  
  typewriterElements.forEach(element => {
    const text = element.textContent;
    const speed = parseInt(element.dataset.speed) || 100;
    
    element.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      }
    };
    
    // Start typewriter when element is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.unobserve(element);
        }
      });
    });
    
    observer.observe(element);
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize main portfolio website
  new PortfolioWebsite();
  
  // Initialize additional features
  addLoadingStates();
  initParallaxEffect();
  initTypewriter();
  
  // Add some CSS classes for animations
  document.body.classList.add('loaded');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Page is hidden, pause any animations or timers
    document.body.classList.add('page-hidden');
  } else {
    // Page is visible, resume animations
    document.body.classList.remove('page-hidden');
  }
});

// Performance monitoring
window.addEventListener('load', () => {
  // Log page load time for optimization
  const perfData = performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
  console.log(`Page loaded in ${pageLoadTime}ms`);
});

// Service worker registration for offline functionality (if needed)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment if you want to add service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(registration => console.log('SW registered'))
    //   .catch(registrationError => console.log('SW registration failed'));
  });
}
