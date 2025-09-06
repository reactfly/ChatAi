// Main JavaScript

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initCopyButtons();
    initAnimations();
    initToasts();
});

// Navigation
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Copy to Clipboard
function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const codeElement = document.getElementById(targetId);
            
            if (codeElement) {
                const text = codeElement.textContent;
                navigator.clipboard.writeText(text).then(() => {
                    // Success feedback
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> Copiado!';
                    this.classList.add('copied');
                    
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                        this.classList.remove('copied');
                    }, 2000);
                    
                    // Show toast
                    showToast('Código copiado!', 'success');
                }).catch(err => {
                    console.error('Erro ao copiar:', err);
                    showToast('Erro ao copiar código', 'error');
                });
            }
        });
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal(this.id);
        }
    });
});

// Tab Functions
function openTab(evt, tabId) {
    const tabContents = document.querySelectorAll('.tab-content');
    const tabLinks = document.querySelectorAll('.tab-link');
    
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    tabLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(tabId).classList.add('active');
    evt.currentTarget.classList.add('active');
}

// Accordion Functions
function toggleAccordion(evt) {
    const header = evt.currentTarget;
    const content = header.nextElementSibling;
    const allHeaders = document.querySelectorAll('.accordion-header');
    const allContents = document.querySelectorAll('.accordion-content');
    
    // Close all other accordions
    allHeaders.forEach(h => {
        if (h !== header) {
            h.classList.remove('active');
        }
    });
    
    allContents.forEach(c => {
        if (c !== content) {
            c.classList.remove('active');
        }
    });
    
    // Toggle current accordion
    header.classList.toggle('active');
    content.classList.toggle('active');
}

// Carousel Functions
const carousels = {};

function initCarousel(carouselId) {
    carousels[carouselId] = {
        currentSlide: 0,
        slides: document.querySelectorAll(`#${carouselId} .carousel-item`).length
    };
}

function changeSlide(direction, carouselId) {
    if (!carousels[carouselId]) {
        initCarousel(carouselId);
    }
    
    const carousel = carousels[carouselId];
    const items = document.querySelectorAll(`#${carouselId} .carousel-item`);
    const indicators = document.querySelectorAll(`#${carouselId} .indicator`);
    
    carousel.currentSlide += direction;
    
    if (carousel.currentSlide >= carousel.slides) {
        carousel.currentSlide = 0;
    } else if (carousel.currentSlide < 0) {
        carousel.currentSlide = carousel.slides - 1;
    }
    
    updateCarousel(carouselId);
}

function goToSlide(slideIndex, carouselId) {
    if (!carousels[carouselId]) {
        initCarousel(carouselId);
    }
    
    carousels[carouselId].currentSlide = slideIndex;
    updateCarousel(carouselId);
}

function updateCarousel(carouselId) {
    const carousel = carousels[carouselId];
    const inner = document.querySelector(`#${carouselId} .carousel-inner`);
    const indicators = document.querySelectorAll(`#${carouselId} .indicator`);
    
    inner.style.transform = `translateX(-${carousel.currentSlide * 100}%)`;
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === carousel.currentSlide);
    });
}

// Initialize carousels
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.carousel').forEach(carousel => {
        initCarousel(carousel.id);
    });
});

// Auto-play carousel
document.querySelectorAll('.carousel').forEach(carousel => {
    setInterval(() => {
        changeSlide(1, carousel.id);
    }, 5000);
});

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, duration);
}

function initToasts() {
    // Create toast container if it doesn't exist
    if (!document.getElementById('toastContainer')) {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
}

// Parallax Effect
function handleParallax(e) {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 10;
    const y = (e.clientY - rect.top - rect.height / 2) / 10;
    
    const layers = container.querySelectorAll('.parallax-layer');
    layers.forEach(layer => {
        const speed = layer.dataset.speed || 1;
        layer.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
    });
}

// Reset parallax on mouse leave
document.querySelectorAll('.parallax-container').forEach(container => {
    container.addEventListener('mouseleave', function() {
        const layers = this.querySelectorAll('.parallax-layer');
        layers.forEach(layer => {
            layer.style.transform = 'translateX(0) translateY(0)';
        });
    });
});

// Animations on Scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Re-trigger animation for demo purposes
                if (entry.target.classList.contains('animation-box')) {
                    const animationClass = Array.from(entry.target.classList).find(c => 
                        c.startsWith('fade-') || c.startsWith('slide-') || 
                        c.startsWith('rotate') || c.startsWith('scale-') ||
                        c.includes('bounce') || c.includes('shake')
                    );
                    
                    if (animationClass) {
                        entry.target.style.animation = 'none';
                        setTimeout(() => {
                            entry.target.style.animation = '';
                        }, 10);
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observe all animation elements
    document.querySelectorAll('.fade-in, .fade-up, .fade-down, .fade-left, .fade-right, .slide-in-left, .slide-in-right, .animation-box').forEach(el => {
        observer.observe(el);
    });
}

// Ripple Effect
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('ripple')) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        ripple.style.left = e.offsetX + 'px';
        ripple.style.top = e.offsetY + 'px';
        
        e.target.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Create particles
function createParticles() {
    const particlesContainers = document.querySelectorAll('.particles');
    
    particlesContainers.forEach(container => {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 10 + 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            
            container.appendChild(particle);
        }
    });
}

// Initialize particles
if (document.querySelector('.particles')) {
    createParticles();
}

// Demo interactions
console.log('Sistema de Componentes Web carregado com sucesso!');
console.log('Explore os diferentes elementos, módulos, transições e efeitos disponíveis.');