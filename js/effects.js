// ===== EFEITOS VISUAIS JAVASCRIPT =====

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.parallax-element');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', this.throttle(this.updateParallax.bind(this), 16));
    }
    
    updateParallax() {
        const scrollTop = window.pageYOffset;
        
        this.elements.forEach(element => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const yPos = -(scrollTop * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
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
        }
    }
}

// Scroll Reveal Animation
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('.scroll-reveal, .scroll-fade, .scroll-slide-left, .scroll-slide-right, .scroll-scale');
        this.init();
    }
    
    init() {
        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );
        
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'revealed');
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Magnetic Effect
class MagneticEffect {
    constructor() {
        this.elements = document.querySelectorAll('.magnetic');
        this.init();
    }
    
    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', this.handleMouseMove.bind(this));
            element.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
        });
    }
    
    handleMouseMove(e) {
        const element = e.currentTarget;
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const strength = 0.1;
        element.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    }
    
    handleMouseLeave(e) {
        const element = e.currentTarget;
        element.style.transform = 'translate(0, 0)';
    }
}

// Tilt Effect
class TiltEffect {
    constructor() {
        this.elements = document.querySelectorAll('.tilt-effect');
        this.init();
    }
    
    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', this.handleMouseMove.bind(this));
            element.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
        });
    }
    
    handleMouseMove(e) {
        const element = e.currentTarget;
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * 15;
        const rotateY = (centerX - x) / centerX * 15;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
    
    handleMouseLeave(e) {
        const element = e.currentTarget;
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    }
}

// Glitch Text Effect
class GlitchText {
    constructor(element) {
        this.element = element;
        this.text = element.textContent;
        this.element.setAttribute('data-text', this.text);
        this.init();
    }
    
    init() {
        this.element.addEventListener('mouseenter', this.startGlitch.bind(this));
        this.element.addEventListener('mouseleave', this.stopGlitch.bind(this));
    }
    
    startGlitch() {
        this.element.classList.add('glitch-active');
    }
    
    stopGlitch() {
        this.element.classList.remove('glitch-active');
    }
}

// Typewriter Effect
class TypewriterEffect {
    constructor(element, options = {}) {
        this.element = element;
        this.text = element.textContent;
        this.speed = options.speed || 50;
        this.delay = options.delay || 0;
        this.cursor = options.cursor !== false;
        this.init();
    }
    
    init() {
        this.element.textContent = '';
        if (this.cursor) {
            this.element.style.borderRight = '2px solid';
            this.element.style.animation = 'blinkCursor 1s infinite';
        }
        
        setTimeout(() => {
            this.type();
        }, this.delay);
    }
    
    type() {
        let i = 0;
        const typing = setInterval(() => {
            this.element.textContent += this.text.charAt(i);
            i++;
            
            if (i >= this.text.length) {
                clearInterval(typing);
                if (!this.cursor) {
                    this.element.style.borderRight = 'none';
                    this.element.style.animation = 'none';
                }
            }
        }, this.speed);
    }
}

// Matrix Rain Effect
class MatrixRain {
    constructor(container) {
        this.container = container;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.init();
    }
    
    init() {
        this.container.appendChild(this.canvas);
        this.resize();
        this.setupMatrix();
        this.animate();
        
        window.addEventListener('resize', this.resize.bind(this));
    }
    
    resize() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }
    
    setupMatrix() {
        this.fontSize = 14;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = new Array(this.columns).fill(1);
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}';
    }
    
    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#0F0';
        this.ctx.font = `${this.fontSize}px monospace`;
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.chars.charAt(Math.floor(Math.random() * this.chars.length));
            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);
            
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
        
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Cursor Trail Effect
class CursorTrail {
    constructor() {
        this.particles = [];
        this.cursor = { x: 0, y: 0 };
        this.init();
    }
    
    init() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '9999';
        document.body.appendChild(this.canvas);
        
        this.resize();
        this.bindEvents();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    bindEvents() {
        window.addEventListener('mousemove', (e) => {
            this.cursor.x = e.clientX;
            this.cursor.y = e.clientY;
            this.addParticle();
        });
        
        window.addEventListener('resize', this.resize.bind(this));
    }
    
    addParticle() {
        this.particles.push({
            x: this.cursor.x,
            y: this.cursor.y,
            size: Math.random() * 5 + 1,
            life: 1,
            decay: 0.02
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = '#6366f1';
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
            
            particle.life -= particle.decay;
            
            if (particle.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Floating Elements
class FloatingElements {
    constructor() {
        this.elements = document.querySelectorAll('.float');
        this.init();
    }
    
    init() {
        this.elements.forEach((element, index) => {
            const delay = index * 0.5;
            const duration = 2 + Math.random() * 2;
            
            element.style.animationDelay = `${delay}s`;
            element.style.animationDuration = `${duration}s`;
        });
    }
}

// Liquid Button Effect
class LiquidButton {
    constructor() {
        this.buttons = document.querySelectorAll('.liquid-btn');
        this.init();
    }
    
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', this.createRipple.bind(this));
        });
    }
    
    createRipple(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Morphing Shapes
class MorphingShapes {
    constructor() {
        this.shapes = document.querySelectorAll('.morph-shape');
        this.init();
    }
    
    init() {
        this.shapes.forEach(shape => {
            shape.addEventListener('mouseenter', this.startMorph.bind(this));
            shape.addEventListener('mouseleave', this.resetMorph.bind(this));
        });
    }
    
    startMorph(e) {
        const shape = e.currentTarget;
        if (shape.classList.contains('morph-circle')) {
            shape.style.borderRadius = '20%';
            shape.style.transform = 'rotate(45deg)';
        } else if (shape.classList.contains('morph-square')) {
            shape.style.borderRadius = '50%';
            shape.style.transform = 'scale(1.2)';
        }
    }
    
    resetMorph(e) {
        const shape = e.currentTarget;
        if (shape.classList.contains('morph-circle')) {
            shape.style.borderRadius = '50%';
            shape.style.transform = 'rotate(0deg)';
        } else if (shape.classList.contains('morph-square')) {
            shape.style.borderRadius = '0';
            shape.style.transform = 'scale(1)';
        }
    }
}

// Initialize all effects
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Parallax
    new ParallaxEffect();
    
    // Initialize Scroll Reveal
    new ScrollReveal();
    
    // Initialize Magnetic Effect
    new MagneticEffect();
    
    // Initialize Tilt Effect
    new TiltEffect();
    
    // Initialize Glitch Text
    document.querySelectorAll('.glitch-text').forEach(element => {
        new GlitchText(element);
    });
    
    // Initialize Typewriter Effect
    document.querySelectorAll('.typewriter').forEach(element => {
        new TypewriterEffect(element, {
            speed: 50,
            delay: 1000
        });
    });
    
    // Initialize Matrix Rain
    document.querySelectorAll('.matrix-container').forEach(container => {
        new MatrixRain(container);
    });
    
    // Initialize Floating Elements
    new FloatingElements();
    
    // Initialize Liquid Buttons
    new LiquidButton();
    
    // Initialize Morphing Shapes
    new MorphingShapes();
    
    // Optional: Initialize Cursor Trail (uncomment if needed)
    // new CursorTrail();
});

// Export classes for global use
window.UIEffects = {
    ParallaxEffect,
    ScrollReveal,
    MagneticEffect,
    TiltEffect,
    GlitchText,
    TypewriterEffect,
    MatrixRain,
    CursorTrail,
    FloatingElements,
    LiquidButton,
    MorphingShapes
};