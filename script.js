// Smooth scrolling for navigation links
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

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.destination-card, .service-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Button interactions
document.querySelectorAll('.cta-btn, .cta-btn-large').forEach(button => {
    button.addEventListener('mouseover', function () {
        this.style.transform = 'scale(1.05)';
    });
    button.addEventListener('mouseout', function () {
        this.style.transform = 'scale(1)';
    });
});

// Add click animation to explore buttons
document.querySelectorAll('.explore-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        alert('Explore ' + this.parentElement.querySelector('h3').textContent + '!');
    });
});

// Update navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 0) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});
