// ===== SISTEMA DE PARTÍCULAS =====

class ParticleSystem {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        this.isRunning = false;
        
        // Default options
        this.options = {
            particleCount: 100,
            particleSize: 2,
            particleSpeed: 1,
            particleColor: '#6366f1',
            connectionDistance: 100,
            connectionOpacity: 0.3,
            mouseInteraction: true,
            mouseRadius: 150,
            backgroundColor: 'transparent',
            ...options
        };
        
        this.mouse = { x: 0, y: 0 };
        this.init();
    }
    
    init() {
        this.resize();
        this.createParticles();
        this.bindEvents();
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push(new Particle(this.canvas.width, this.canvas.height, this.options));
        }
    }
    
    bindEvents() {
        if (this.options.mouseInteraction) {
            this.canvas.addEventListener('mousemove', (e) => {
                const rect = this.canvas.getBoundingClientRect();
                this.mouse.x = e.clientX - rect.left;
                this.mouse.y = e.clientY - rect.top;
            });
            
            this.canvas.addEventListener('mouseleave', () => {
                this.mouse.x = -1000;
                this.mouse.y = -1000;
            });
        }
        
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
        }
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background if specified
        if (this.options.backgroundColor !== 'transparent') {
            this.ctx.fillStyle = this.options.backgroundColor;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.update(this.canvas.width, this.canvas.height, this.mouse, this.options);
            particle.draw(this.ctx);
        });
        
        // Draw connections
        this.drawConnections();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.options.connectionDistance) {
                    const opacity = (1 - distance / this.options.connectionDistance) * this.options.connectionOpacity;
                    
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

class Particle {
    constructor(canvasWidth, canvasHeight, options) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.vx = (Math.random() - 0.5) * options.particleSpeed;
        this.vy = (Math.random() - 0.5) * options.particleSpeed;
        this.size = options.particleSize + Math.random() * 2;
        this.originalSize = this.size;
        this.color = options.particleColor;
        this.opacity = 0.5 + Math.random() * 0.5;
    }
    
    update(canvasWidth, canvasHeight, mouse, options) {
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off edges
        if (this.x <= 0 || this.x >= canvasWidth) {
            this.vx *= -1;
        }
        if (this.y <= 0 || this.y >= canvasHeight) {
            this.vy *= -1;
        }
        
        // Keep particles within bounds
        this.x = Math.max(0, Math.min(canvasWidth, this.x));
        this.y = Math.max(0, Math.min(canvasHeight, this.y));
        
        // Mouse interaction
        if (options.mouseInteraction && mouse.x > 0 && mouse.y > 0) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < options.mouseRadius) {
                // Repel particles from mouse
                const force = (options.mouseRadius - distance) / options.mouseRadius;
                const angle = Math.atan2(dy, dx);
                this.vx -= Math.cos(angle) * force * 0.5;
                this.vy -= Math.sin(angle) * force * 0.5;
                
                // Increase size when near mouse
                this.size = this.originalSize + force * 3;
            } else {
                this.size = this.originalSize;
            }
        }
        
        // Apply friction
        this.vx *= 0.99;
        this.vy *= 0.99;
        
        // Ensure minimum speed
        if (Math.abs(this.vx) < 0.1) this.vx = (Math.random() - 0.5) * options.particleSpeed;
        if (Math.abs(this.vy) < 0.1) this.vy = (Math.random() - 0.5) * options.particleSpeed;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Add glow effect
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        
        ctx.restore();
    }
}

// Fireworks Particle System
class FireworksSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.fireworks = [];
        this.particles = [];
        this.animationId = null;
        this.isRunning = false;
        
        this.init();
    }
    
    init() {
        this.resize();
        this.bindEvents();
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    bindEvents() {
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.createFirework(x, y);
        });
        
        window.addEventListener('resize', () => this.resize());
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
            
            // Auto-create fireworks
            this.autoFireworks = setInterval(() => {
                if (Math.random() < 0.3) {
                    const x = Math.random() * this.canvas.width;
                    const y = Math.random() * this.canvas.height * 0.5;
                    this.createFirework(x, y);
                }
            }, 1000);
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            if (this.autoFireworks) {
                clearInterval(this.autoFireworks);
            }
        }
    }
    
    createFirework(x, y) {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        for (let i = 0; i < 30; i++) {
            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 2 + Math.random() * 4;
            
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                decay: 0.02,
                color: color,
                size: 2 + Math.random() * 3
            });
        }
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // gravity
            particle.life -= particle.decay;
            
            // Draw particle
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
            
            // Remove dead particles
            if (particle.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// Snow Effect
class SnowEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.snowflakes = [];
        this.animationId = null;
        this.isRunning = false;
        
        this.init();
    }
    
    init() {
        this.resize();
        this.createSnowflakes();
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    createSnowflakes() {
        this.snowflakes = [];
        const count = Math.floor((this.canvas.width * this.canvas.height) / 10000);
        
        for (let i = 0; i < count; i++) {
            this.snowflakes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 1 + 0.5,
                opacity: Math.random() * 0.8 + 0.2
            });
        }
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
        }
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.snowflakes.forEach(flake => {
            // Update position
            flake.y += flake.speed;
            flake.x += Math.sin(flake.y * 0.01) * 0.5;
            
            // Reset position if off screen
            if (flake.y > this.canvas.height) {
                flake.y = -10;
                flake.x = Math.random() * this.canvas.width;
            }
            
            // Draw snowflake
            this.ctx.save();
            this.ctx.globalAlpha = flake.opacity;
            this.ctx.fillStyle = 'white';
            this.ctx.beginPath();
            this.ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// Global particle system instances
let particleSystem = null;
let fireworksSystem = null;
let snowSystem = null;

// Global functions for controlling particles
window.startParticles = function() {
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        if (!particleSystem) {
            particleSystem = new ParticleSystem(canvas, {
                particleCount: 50,
                particleSize: 2,
                particleSpeed: 0.5,
                connectionDistance: 120,
                mouseInteraction: true,
                backgroundColor: 'rgba(15, 15, 35, 1)'
            });
        }
        particleSystem.start();
    }
};

window.stopParticles = function() {
    if (particleSystem) {
        particleSystem.stop();
    }
};

window.startFireworks = function() {
    const canvas = document.getElementById('fireworksCanvas');
    if (canvas) {
        if (!fireworksSystem) {
            fireworksSystem = new FireworksSystem(canvas);
        }
        fireworksSystem.start();
    }
};

window.stopFireworks = function() {
    if (fireworksSystem) {
        fireworksSystem.stop();
    }
};

window.startSnow = function() {
    const canvas = document.getElementById('snowCanvas');
    if (canvas) {
        if (!snowSystem) {
            snowSystem = new SnowEffect(canvas);
        }
        snowSystem.start();
    }
};

window.stopSnow = function() {
    if (snowSystem) {
        snowSystem.stop();
    }
};

// Initialize particles when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Auto-start particles if canvas exists
    const particleCanvas = document.getElementById('particleCanvas');
    if (particleCanvas) {
        startParticles();
    }
});

// Export classes for global use
window.ParticleEffects = {
    ParticleSystem,
    FireworksSystem,
    SnowEffect
};