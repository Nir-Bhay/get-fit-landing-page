// Get Fit - Main JavaScript

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
const mobileNavBackdrop = document.querySelector('.mobile-nav-backdrop');

function toggleMobileMenu() {
    mobileNavOverlay?.classList.toggle('active');
    mobileNavBackdrop?.classList.toggle('active');
    document.body.style.overflow = mobileNavOverlay?.classList.contains('active') ? 'hidden' : '';
}

mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
mobileNavBackdrop?.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-overlay a').forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
});

// Form handling
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Placeholder for form submission
        console.log('Form submitted');
    });
});

// Email subscription handling
const subscribeBtn = document.querySelector('button[type="submit"], .subscribe-btn');
const emailInput = document.querySelector('input[type="email"]');

if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailInput.value;
        if (email && email.includes('@')) {
            alert('Thank you for subscribing!');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Apply to elements with fade-in-up class
document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});
