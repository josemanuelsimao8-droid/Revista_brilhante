// Revista Brilhante - JavaScript

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
}

// Set active navigation link
const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('nav a, .mobile-nav a');

navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || 
      (currentPath === '/' && href === 'index.html') ||
      (currentPath.endsWith(href))) {
    link.classList.add('active');
  }
});

// Carousel functionality
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.items = element.querySelectorAll('.carousel-item');
    this.dots = element.querySelectorAll('.carousel-dot');
    this.currentIndex = 0;
    this.autoplayInterval = null;
    
    this.init();
  }
  
  init() {
    this.showSlide(0);
    this.startAutoplay();
    
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        this.showSlide(index);
        this.resetAutoplay();
      });
    });
  }
  
  showSlide(index) {
    this.items.forEach(item => item.classList.remove('active'));
    this.dots.forEach(dot => dot.classList.remove('active'));
    
    this.currentIndex = index;
    this.items[index].classList.add('active');
    this.dots[index].classList.add('active');
  }
  
  nextSlide() {
    const next = (this.currentIndex + 1) % this.items.length;
    this.showSlide(next);
  }
  
  startAutoplay() {
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
  
  resetAutoplay() {
    clearInterval(this.autoplayInterval);
    this.startAutoplay();
  }
}

// Initialize all carousels
document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => new Carousel(carousel));
});

// Category filter
const categoryButtons = document.querySelectorAll('.category-btn');
const postCards = document.querySelectorAll('.post-card');

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.textContent.trim();
    
    // Update active button
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter posts
    postCards.forEach(card => {
      const cardCategory = card.querySelector('.post-category')?.textContent.trim();
      
      if (category === 'Todos' || cardCategory === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Form submission
const forms = document.querySelectorAll('form');

forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    console.log('Form submitted:', data);
    
    // Show success message
    alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
    
    // Reset form
    form.reset();
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Add scroll-based header shadow
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
  }
});
