// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeContactForm();
    initializeNewsletterForm();
    initializePackageInteractions();
    initializeSmoothScrolling();
});

// Navigation Functions
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Active nav link highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

// Scroll Effects
function initializeScrollEffects() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.highlight-card, .destination-card, .package-card, .blog-card, .benefit-card, .itinerary-day');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Contact Form Functions
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission();
        });
    }
}

function handleContactFormSubmission() {
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        destination: document.getElementById('destination').value,
        message: document.getElementById('message').value.trim()
    };

    // Basic form validation
    if (!validateContactForm(formData)) {
        return;
    }

    // Create WhatsApp message
    const whatsappMessage = createWhatsAppMessage(formData);
    
    // Open WhatsApp
    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
    
    // Show success message
    showFormSuccess();
    
    // Reset form
    document.getElementById('contactForm').reset();
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.name) {
        errors.push('Name is required');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Valid email is required');
    }
    
    if (!data.phone || !isValidPhone(data.phone)) {
        errors.push('Valid phone number is required');
    }
    
    if (!data.message) {
        errors.push('Message is required');
    }
    
    if (errors.length > 0) {
        showFormErrors(errors);
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function createWhatsAppMessage(data) {
    let message = `Hello Breeziah Travels! My name is ${data.name}. `;
    
    if (data.destination) {
        message += `I'm interested in ${data.destination}. `;
    }
    
    message += `${data.message} `;
    message += `You can reach me at ${data.phone} or ${data.email}.`;
    
    return message;
}

function showFormErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.form-error');
    existingErrors.forEach(error => error.remove());
    
    // Create error message container
    const errorContainer = document.createElement('div');
    errorContainer.className = 'form-error';
    errorContainer.style.cssText = `
        background: #fee;
        border: 1px solid #fcc;
        color: #c33;
        padding: 10px 15px;
        border-radius: 5px;
        margin: 10px 0;
        font-size: 14px;
    `;
    
    const errorList = document.createElement('ul');
    errorList.style.margin = '0';
    errorList.style.paddingLeft = '20px';
    
    errors.forEach(error => {
        const listItem = document.createElement('li');
        listItem.textContent = error;
        errorList.appendChild(listItem);
    });
    
    errorContainer.appendChild(errorList);
    
    // Insert before the form
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(errorContainer, form);
    
    // Scroll to error message
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showFormSuccess() {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => msg.remove());
    
    // Create success message
    const successContainer = document.createElement('div');
    successContainer.className = 'form-success';
    successContainer.style.cssText = `
        background: #efe;
        border: 1px solid #cfc;
        color: #363;
        padding: 15px;
        border-radius: 5px;
        margin: 10px 0;
        font-size: 14px;
        text-align: center;
    `;
    successContainer.innerHTML = `
        <i class="fas fa-check-circle" style="color: #27ae60; margin-right: 8px;"></i>
        Your message has been sent via WhatsApp! We'll get back to you soon.
    `;
    
    // Insert before the form
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(successContainer, form);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successContainer.remove();
    }, 5000);
}

// Newsletter Form
function initializeNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value.trim();
            
            if (email && isValidEmail(email)) {
                // Create WhatsApp message for newsletter subscription
                const message = `Hello Breeziah Travels! I would like to subscribe to your newsletter. My email is: ${email}`;
                const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
                window.open(whatsappURL, '_blank');
                
                // Reset form and show success
                form.reset();
                showNewsletterSuccess(form);
            } else {
                showNewsletterError(form, 'Please enter a valid email address');
            }
        });
    });
}

function showNewsletterSuccess(form) {
    const button = form.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = 'Subscribed! ✓';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 3000);
}

function showNewsletterError(form, message) {
    const button = form.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = message;
    button.style.background = '#e74c3c';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 3000);
}

// Package Interaction Functions
function initializePackageInteractions() {
    // Add click handlers for package cards
    const packageCards = document.querySelectorAll('.package-card');
    packageCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            // Don't navigate if clicking on the button
            if (!e.target.classList.contains('package-btn')) {
                const detailsBtn = card.querySelector('.package-btn');
                if (detailsBtn) {
                    window.location.href = detailsBtn.href;
                }
            }
        });
    });

    // Add hover effects
    const hoverCards = document.querySelectorAll('.package-card, .destination-card, .blog-card');
    hoverCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
}

// Package Detail Page Functions
function getQuote(packageName) {
    const message = `Hello Breeziah Travels! I would like to get a quote for the "${packageName}" package. Please provide me with detailed pricing and availability information.`;
    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

function whatsappEnquiry(packageName) {
    const message = `Hello Breeziah Travels! I'm interested in the "${packageName}" package. Could you please share more details about this tour?`;
    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

function downloadItinerary() {
    // Since we can't generate PDFs client-side, we'll redirect to WhatsApp for PDF request
    const packageTitle = document.querySelector('.package-info h1').textContent;
    const message = `Hello Breeziah Travels! Could you please send me the detailed PDF itinerary for the "${packageTitle}" package?`;
    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// General WhatsApp Functions
function openWhatsApp(customMessage = '') {
    const defaultMessage = 'Hello Breeziah Travels! I would like to know more about your Northeast India tour packages.';
    const message = customMessage || defaultMessage;
    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility Functions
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

// Search functionality (if needed in future)
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const debouncedSearch = debounce(performSearch, 300);
    searchInput.addEventListener('input', debouncedSearch);
}

function performSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const searchResults = document.getElementById('searchResults');
    
    if (!query) {
        searchResults.innerHTML = '';
        return;
    }
    
    // This would implement actual search functionality
    console.log('Searching for:', query);
}

// Analytics and Tracking (placeholder for future implementation)
function trackEvent(eventName, properties = {}) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', eventName, properties);
    
    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    // In production, you might want to send errors to a logging service
    // trackEvent('javascript_error', {
    //     message: e.error.message,
    //     filename: e.filename,
    //     line: e.lineno
    // });
});

// Performance Monitoring
function measurePageLoad() {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const navTiming = performance.getEntriesByType('navigation')[0];
            const pageLoadTime = navTiming.loadEventEnd - navTiming.fetchStart;
            
            console.log('Page load time:', pageLoadTime + 'ms');
            
            // Track page load performance
            trackEvent('page_load_time', {
                load_time: Math.round(pageLoadTime),
                page_url: window.location.pathname
            });
        }, 0);
    });
}

// Initialize performance monitoring
measurePageLoad();

// Service Worker Registration (for future PWA implementation)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(function(registration) {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch(function(registrationError) {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}

// Image Lazy Loading (for better performance)
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// Initialize lazy loading
initializeLazyLoading();

// Accessibility Improvements
function initializeAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #000;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        border-radius: 0 0 4px 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id if it doesn't exist
    const main = document.querySelector('main') || document.querySelector('.hero') || document.querySelector('section');
    if (main && !main.id) {
        main.id = 'main-content';
    }
}

// Initialize accessibility features
initializeAccessibility();

// Page-specific initializations
function initializePageSpecific() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'contact.html':
            // Additional contact page functionality
            initializeContactPageFeatures();
            break;
        case 'packages.html':
            // Additional packages page functionality
            initializePackagesPageFeatures();
            break;
        // Add more cases as needed
    }
}

function initializeContactPageFeatures() {
    // Auto-focus on first form field
    const firstInput = document.querySelector('#contactForm input');
    if (firstInput) {
        setTimeout(() => firstInput.focus(), 500);
    }
}

function initializePackagesPageFeatures() {
    // Add filter functionality if needed in future
    console.log('Packages page loaded');
}

// Initialize page-specific features
initializePageSpecific();

// Export functions for global use
window.BreezwahTravels = {
    getQuote,
    whatsappEnquiry,
    downloadItinerary,
    openWhatsApp,
    trackEvent
};
