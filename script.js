// ==========================================
// ULTRA-MODERN PORTFOLIO - JAVASCRIPT
// ==========================================

// ==========================================
// 1. TYPING ANIMATION
// ==========================================

const roles = [
    'Aspiring Software Engineer',
    'Full-Stack Developer',
    'Problem Solver',
    'Tech Enthusiast'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const delayBetweenRoles = 2000;

function typeAnimation() {
    const typingText = document.querySelector('.typing-text');
    const currentRole = roles[roleIndex];

    if (!isDeleting && charIndex < currentRole.length) {
        typingText.textContent += currentRole.charAt(charIndex);
        charIndex++;
        setTimeout(typeAnimation, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(typeAnimation, deletingSpeed);
    } else if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeAnimation, delayBetweenRoles);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeAnimation, 200);
    }
}

// ==========================================
// 2. PARTICLE CANVAS ANIMATION
// ==========================================

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const maxParticles = 50;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.color = Math.random() > 0.5 ? '#00d4ff' : '#a78bfa';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function initParticles() {
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - distance / 150)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ==========================================
// 3. NAVIGATION & SCROLL HANDLING
// ==========================================

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

// Active link highlighting
function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.borderBottomColor = 'rgba(0, 212, 255, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.85)';
        navbar.style.borderBottomColor = 'rgba(0, 212, 255, 0.1)';
    }

    updateActiveLink();
});

// Smooth scroll for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navMenu.style.display = 'none';
        }
    });
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    if (navMenu.style.display === 'none' || navMenu.style.display === '') {
        navMenu.style.display = 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.flexDirection = 'column';
        navMenu.style.top = '60px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'rgba(10, 14, 39, 0.98)';
        navMenu.style.padding = '20px';
        navMenu.style.borderBottom = '1px solid rgba(0, 212, 255, 0.1)';
        navMenu.style.gap = '10px';
    } else {
        navMenu.style.display = 'none';
    }
});

// ==========================================
// 4. THEME TOGGLE
// ==========================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon();

function updateThemeIcon() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const icon = themeToggle.querySelector('i');

    if (currentTheme === 'dark') {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});

// ==========================================
// 5. PROJECT FILTERING
// ==========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        // Filter projects
        projectCards.forEach(card => {
            card.classList.remove('hidden');
            if (filterValue !== 'all' && card.getAttribute('data-category') !== filterValue) {
                card.classList.add('hidden');
                card.style.animation = 'none';
            } else {
                card.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    });
});

// ==========================================
// 6. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all skill items and timeline items
document.querySelectorAll('.skill-item, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==========================================
// 7. CONTACT FORM HANDLING
// ==========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Success message
        alert('Thank you for your message! I will get back to you soon.');

        // Reset form
        contactForm.reset();
    });
}

// ==========================================
// 8. SMOOTH SCROLL BEHAVIOR
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// 9. SCROLL TO TOP ON PAGE LOAD
// ==========================================

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ==========================================
// 10. INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Start typing animation
    typeAnimation();

    // Add stagger to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.setProperty('animation-delay', `${index * 0.1}s`);
    });

    // Add stagger to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.setProperty('animation-delay', `${index * 0.1}s`);
    });

    // Update active link on page load
    updateActiveLink();

    // Add scroll listener for real-time updates
    window.addEventListener('scroll', updateActiveLink);

    // Animate stat numbers
    animateStats();

    // Add enhanced hover effects
    addHoverEffects();
});

// ==========================================
// 11. STAT COUNTER ANIMATION
// ==========================================

function animateStats() {
    const highlightNumbers = document.querySelectorAll('.highlight-number');
    const observerOptions = {
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;

                // Only animate numeric values
                if (text !== '∞') {
                    const finalValue = parseInt(text);
                    animateCounter(element, finalValue);
                }

                statsObserver.unobserve(element);
            }
        });
    }, observerOptions);

    highlightNumbers.forEach(num => statsObserver.observe(num));
}

function animateCounter(element, finalValue) {
    const startValue = 0;
    const duration = 1000;
    const increment = finalValue / (duration / 16);
    let currentValue = startValue;

    const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue + '+';
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(currentValue) + '+';
        }
    }, 16);
}

// ==========================================
// 12. ENHANCED HOVER EFFECTS
// ==========================================

function addHoverEffects() {
    const buttons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary');
    const cards = document.querySelectorAll('.project-card, .skill-category');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.boxShadow = 'var(--shadow-xl)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.boxShadow = '';
        });
    });
}

// ==========================================
// 13. KEYBOARD NAVIGATION
// ==========================================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        navMenu.style.display = 'none';
    }

    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown') {
        const sections = Array.from(document.querySelectorAll('section'));
        const currentSection = sections.find(s =>
            s.offsetTop <= window.pageYOffset + window.innerHeight / 2
        );
        const nextSection = sections[sections.indexOf(currentSection) + 1];
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==========================================
// 14. PERFORMANCE OPTIMIZATION
// ==========================================

// Lazy load images (if any)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==========================================
// 15. PAGE VISIBILITY HANDLING
// ==========================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Reduce particle animation when tab is hidden
        particles.length = Math.floor(maxParticles / 3);
    } else {
        // Restore particles when tab is visible
        while (particles.length < maxParticles) {
            particles.push(new Particle());
        }
    }
});

// ==========================================
// 16. SCROLL POSITION RESTORATION
// ==========================================

if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
}

// Save scroll position before leaving
window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('scrollPosition', window.scrollY);
});

// Restore scroll position after loading
if (sessionStorage.getItem('scrollPosition') !== null) {
    window.addEventListener('load', () => {
        const scrollPosition = sessionStorage.getItem('scrollPosition');
        window.scrollTo(0, parseInt(scrollPosition));
        sessionStorage.removeItem('scrollPosition');
    });
}

// ==========================================
// 17. DEBUG LOGS (Remove in production)
// ==========================================

console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cDesigned & Developed by Srinidhi', 'color: #a78bfa; font-size: 12px;');
