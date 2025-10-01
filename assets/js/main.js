/*==================== SHOW/HIDE MENU ====================*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

// Hide menu
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Hide menu when clicking on nav links
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

/*==================== HEADER SCROLL EFFECT ====================*/
function scrollHeader() {
  const header = document.getElementById('header');
  
  if (this.scrollY >= 50) {
    header.style.background = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = 'none';
  }
}

window.addEventListener('scroll', scrollHeader);

/*==================== BACK TO TOP ====================*/
function scrollTop() {
  const scrollTop = document.getElementById('back-to-top');
  
  if (this.scrollY >= 560) {
    scrollTop.classList.add('show');
  } else {
    scrollTop.classList.remove('show');
  }
}

window.addEventListener('scroll', scrollTop);

// Back to top functionality
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/*==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================*/
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    const targetId = link.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const headerHeight = document.getElementById('header').offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/*==================== GALLERY TABS ====================*/
const galleryTabs = document.querySelectorAll('.gallery__tab');
const galleryGrids = document.querySelectorAll('.gallery__grid');

galleryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    
    // Remove active class from all tabs and grids
    galleryTabs.forEach(t => t.classList.remove('gallery__tab--active'));
    galleryGrids.forEach(g => g.classList.remove('gallery__grid--active'));
    
    // Add active class to clicked tab and corresponding grid
    tab.classList.add('gallery__tab--active');
    document.getElementById(targetTab).classList.add('gallery__grid--active');
  });
});

/*==================== MODAL FUNCTIONALITY ====================*/
const consultationBtns = document.querySelectorAll('#consultation-btn, #cta-consultation-btn');
const callbackBtn = document.getElementById('callback-btn');
const consultationModal = document.getElementById('consultation-modal');
const modalClose = document.getElementById('modal-close');
const consultationForm = document.getElementById('consultation-form');

// Show modal
function showModal() {
  consultationModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

// Hide modal
function hideModal() {
  consultationModal.classList.remove('show');
  document.body.style.overflow = '';
}

// Add event listeners to consultation buttons
consultationBtns.forEach(btn => {
  btn.addEventListener('click', showModal);
});

// Add event listener to callback button
if (callbackBtn) {
  callbackBtn.addEventListener('click', showModal);
}

// Close modal
if (modalClose) {
  modalClose.addEventListener('click', hideModal);
}

// Close modal when clicking outside
if (consultationModal) {
  consultationModal.addEventListener('click', (e) => {
    if (e.target === consultationModal) {
      hideModal();
    }
  });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && consultationModal.classList.contains('show')) {
    hideModal();
  }
});

/*==================== FORM SUBMISSION ====================*/
if (consultationForm) {
  consultationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(consultationForm);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      service: formData.get('service'),
      comment: formData.get('comment')
    };
    
    // Simulate form submission
    console.log('Form data:', data);
    
    // Show success message
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
    
    // Reset form and close modal
    consultationForm.reset();
    hideModal();
  });
}

/*==================== PHONE NUMBER FORMATTING ====================*/
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach(input => {
  input.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.startsWith('375')) {
      value = value.substring(3);
    }
    
    if (value.length > 0) {
      if (value.length <= 2) {
        value = `+375 (${value}`;
      } else if (value.length <= 5) {
        value = `+375 (${value.substring(0, 2)}) ${value.substring(2)}`;
      } else if (value.length <= 7) {
        value = `+375 (${value.substring(0, 2)}) ${value.substring(2, 5)}-${value.substring(5)}`;
      } else {
        value = `+375 (${value.substring(0, 2)}) ${value.substring(2, 5)}-${value.substring(5, 7)}-${value.substring(7, 9)}`;
      }
    }
    
    e.target.value = value;
  });
});

/*==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================*/
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
    }
  });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.service__card, .doctor__card, .review__card, .gallery__item, .feature');
animateElements.forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

/*==================== LAZY LOADING FOR IMAGES ====================*/
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.addEventListener('load', () => {
          img.classList.add('loaded');
        });
        imageObserver.unobserve(img);
      }
    }
  });
});

const lazyImages = document.querySelectorAll('img[data-src]');
lazyImages.forEach(img => imageObserver.observe(img));

/*==================== SERVICES CARD HOVER EFFECTS ====================*/
const serviceCards = document.querySelectorAll('.service__card');

serviceCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const icon = card.querySelector('.service__icon');
    if (icon) {
      icon.style.transform = 'scale(1.1) rotate(5deg)';
    }
  });
  
  card.addEventListener('mouseleave', () => {
    const icon = card.querySelector('.service__icon');
    if (icon) {
      icon.style.transform = 'scale(1) rotate(0deg)';
    }
  });
});

/*==================== REVIEWS SLIDER AUTO-SCROLL ====================*/
let currentReview = 0;
const reviews = document.querySelectorAll('.review__card');

function showNextReview() {
  if (reviews.length > 0) {
    reviews[currentReview].style.transform = 'translateX(-100%)';
    currentReview = (currentReview + 1) % reviews.length;
    
    setTimeout(() => {
      reviews.forEach((review, index) => {
        review.style.transform = index === currentReview ? 'translateX(0)' : 'translateX(100%)';
      });
    }, 300);
  }
}

// Auto-scroll reviews every 5 seconds
setInterval(showNextReview, 5000);

/*==================== STATISTICS COUNTER ANIMATION ====================*/
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    element.textContent = Math.floor(current);
    
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    }
  }, 16);
}

// Animate statistics when they come into view
const statNumbers = document.querySelectorAll('.hero__stat-number');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.textContent.replace(/\D/g, ''));
      const suffix = entry.target.textContent.replace(/\d/g, '');
      
      animateCounter(entry.target, target);
      
      // Add suffix back after animation
      setTimeout(() => {
        entry.target.textContent = target + suffix;
      }, 2000);
      
      statsObserver.unobserve(entry.target);
    }
  });
});

statNumbers.forEach(stat => statsObserver.observe(stat));

/*==================== GALLERY IMAGE HOVER EFFECTS ====================*/
const galleryItems = document.querySelectorAll('.gallery__item');

galleryItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const beforeImg = item.querySelector('.gallery__img--before');
    const afterImg = item.querySelector('.gallery__img--after');
    
    if (beforeImg && afterImg) {
      beforeImg.style.opacity = '0.3';
      afterImg.style.transform = 'scale(1.05)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    const beforeImg = item.querySelector('.gallery__img--before');
    const afterImg = item.querySelector('.gallery__img--after');
    
    if (beforeImg && afterImg) {
      beforeImg.style.opacity = '1';
      afterImg.style.transform = 'scale(1)';
    }
  });
});

/*==================== PRELOADER ====================*/
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 300);
  }
});

/*==================== ERROR HANDLING ====================*/
window.addEventListener('error', (e) => {
  console.error('JavaScript error:', e.error);
});

/*==================== PERFORMANCE OPTIMIZATION ====================*/
// Debounce scroll events
function debounce(func, wait) {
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

// Apply debounce to scroll events
const debouncedScrollHeader = debounce(scrollHeader, 10);
const debouncedScrollTop = debounce(scrollTop, 10);

window.removeEventListener('scroll', scrollHeader);
window.removeEventListener('scroll', scrollTop);
window.addEventListener('scroll', debouncedScrollHeader);
window.addEventListener('scroll', debouncedScrollTop);

/*==================== ACCESSIBILITY IMPROVEMENTS ====================*/
// Focus management for modal
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
  
  firstFocusable.focus();
}

// Apply focus trap when modal is shown
if (consultationModal) {
  const originalShowModal = showModal;
  showModal = function() {
    originalShowModal();
    trapFocus(consultationModal);
  };
}

/*==================== SERVICE WORKER REGISTRATION ====================*/
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

console.log('KANO Dental Clinic website loaded successfully!');