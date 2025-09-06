// Advanced Component Functions

class ComponentSystem {
    constructor() {
        this.components = new Map();
        this.init();
    }
    
    init() {
        this.initDropdowns();
        this.initTooltips();
        this.initProgressBars();
        this.initCounters();
        this.initRatings();
        this.initSwitches();
        this.initDatePickers();
        this.initColorPickers();
    }
    
    // Dropdown Component
    initDropdowns() {
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            if (toggle && menu) {
                toggle.addEventListener('click', (e) => {
                    e.stopPropagation();
                    menu.classList.toggle('show');
                });
                
                document.addEventListener('click', () => {
                    menu.classList.remove('show');
                });
                
                menu.querySelectorAll('.dropdown-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        e.preventDefault();
                        toggle.textContent = item.textContent;
                        menu.classList.remove('show');
                    });
                });
            }
        });
    }
    
    // Tooltip Component
    initTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(element => {
            const tooltipText = element.getAttribute('data-tooltip');
            const tooltipPosition = element.getAttribute('data-tooltip-position') || 'top';
            
            element.addEventListener('mouseenter', (e) => {
                const tooltip = document.createElement('div');
                tooltip.className = `tooltip tooltip-${tooltipPosition}`;
                tooltip.textContent = tooltipText;
                
                document.body.appendChild(tooltip);
                
                const rect = element.getBoundingClientRect();
                
                switch(tooltipPosition) {
                    case 'top':
                        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
                        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
                        break;
                    case 'bottom':
                        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
                        tooltip.style.top = rect.bottom + 10 + 'px';
                        break;
                    case 'left':
                        tooltip.style.left = rect.left - tooltip.offsetWidth - 10 + 'px';
                        tooltip.style.top = rect.top + rect.height / 2 - tooltip.offsetHeight / 2 + 'px';
                        break;
                    case 'right':
                        tooltip.style.left = rect.right + 10 + 'px';
                        tooltip.style.top = rect.top + rect.height / 2 - tooltip.offsetHeight / 2 + 'px';
                        break;
                }
                
                element._tooltip = tooltip;
            });
            
            element.addEventListener('mouseleave', () => {
                if (element._tooltip) {
                    element._tooltip.remove();
                    delete element._tooltip;
                }
            });
        });
    }
    
    // Progress Bar Component
    initProgressBars() {
        document.querySelectorAll('.progress').forEach(progress => {
            const bar = progress.querySelector('.progress-bar');
            const value = parseInt(bar.getAttribute('data-value') || 0);
            
            // Animate on scroll
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            bar.style.width = value + '%';
                            if (bar.querySelector('.progress-label')) {
                                bar.querySelector('.progress-label').textContent = value + '%';
                            }
                        }, 200);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(progress);
        });
    }
    
    // Counter Component
    initCounters() {
        document.querySelectorAll('.counter').forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target') || 0);
            const duration = parseInt(counter.getAttribute('data-duration') || 2000);
            const increment = target / (duration / 16);
            let current = 0;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                counter.textContent = target.toLocaleString();
                                clearInterval(timer);
                            } else {
                                counter.textContent = Math.floor(current).toLocaleString();
                            }
                        }, 16);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }
    
    // Rating Component
    initRatings() {
        document.querySelectorAll('.rating').forEach(rating => {
            const stars = rating.querySelectorAll('.star');
            let currentRating = parseInt(rating.getAttribute('data-rating') || 0);
            
            const updateStars = (value) => {
                stars.forEach((star, index) => {
                    star.classList.toggle('active', index < value);
                });
            };
            
            updateStars(currentRating);
            
            if (!rating.classList.contains('readonly')) {
                stars.forEach((star, index) => {
                    star.addEventListener('click', () => {
                        currentRating = index + 1;
                        rating.setAttribute('data-rating', currentRating);
                        updateStars(currentRating);
                        
                        // Trigger custom event
                        rating.dispatchEvent(new CustomEvent('ratingChange', {
                            detail: { rating: currentRating }
                        }));
                    });
                    
                    star.addEventListener('mouseenter', () => {
                        updateStars(index + 1);
                    });
                });
                
                rating.addEventListener('mouseleave', () => {
                    updateStars(currentRating);
                });
            }
        });
    }
    
    // Switch/Toggle Component
    initSwitches() {
        document.querySelectorAll('.switch').forEach(switchEl => {
            const input = switchEl.querySelector('input[type="checkbox"]');
            const slider = switchEl.querySelector('.slider');
            
            if (input && slider) {
                slider.addEventListener('click', () => {
                    input.checked = !input.checked;
                    input.dispatchEvent(new Event('change'));
                });
                
                input.addEventListener('change', () => {
                    switchEl.classList.toggle('active', input.checked);
                });
            }
        });
    }
    
    // Date Picker Component (Simple)
    initDatePickers() {
        document.querySelectorAll('.date-picker').forEach(picker => {
            const input = picker.querySelector('input');
            const calendar = document.createElement('div');
            calendar.className = 'calendar-popup';
            
            input.addEventListener('focus', () => {
                this.showCalendar(picker, calendar);
            });
            
            input.addEventListener('blur', (e) => {
                setTimeout(() => {
                    if (!calendar.contains(document.activeElement)) {
                        calendar.remove();
                    }
                }, 200);
            });
        });
    }
    
    showCalendar(picker, calendar) {
        const input = picker.querySelector('input');
        const date = new Date();
        const month = date.getMonth();
        const year = date.getFullYear();
        
        // Simple calendar HTML
        calendar.innerHTML = `
            <div class="calendar-header">
                <button class="cal-prev">&lt;</button>
                <span class="cal-month">${date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</span>
                <button class="cal-next">&gt;</button>
            </div>
            <div class="calendar-days">
                ${this.generateCalendarDays(year, month)}
            </div>
        `;
        
        picker.appendChild(calendar);
        
        // Add event listeners for calendar navigation
        calendar.querySelector('.cal-prev').addEventListener('click', () => {
            // Previous month logic
        });
        
        calendar.querySelector('.cal-next').addEventListener('click', () => {
            // Next month logic
        });
        
        calendar.querySelectorAll('.cal-day').forEach(day => {
            day.addEventListener('click', () => {
                input.value = day.getAttribute('data-date');
                calendar.remove();
            });
        });
    }
    
    generateCalendarDays(year, month) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        let html = '';
        
        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            html += '<span class="cal-empty"></span>';
        }
        
        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            html += `<span class="cal-day" data-date="${date}">${day}</span>`;
        }
        
        return html;
    }
    
    // Color Picker Component
    initColorPickers() {
        document.querySelectorAll('.color-picker').forEach(picker => {
            const input = picker.querySelector('input');
            const preview = picker.querySelector('.color-preview');
            
            if (input && preview) {
                input.addEventListener('input', (e) => {
                    preview.style.backgroundColor = e.target.value;
                });
                
                preview.addEventListener('click', () => {
                    input.click();
                });
            }
        });
    }
}

// Form Validation
class FormValidator {
    constructor(form) {
        this.form = form;
        this.fields = form.querySelectorAll('[required], [data-validate]');
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => {
            if (!this.validate()) {
                e.preventDefault();
            }
        });
        
        this.fields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            
            field.addEventListener('input', () => {
                this.clearError(field);
            });
        });
    }
    
    validate() {
        let isValid = true;
        
        this.fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const validation = field.getAttribute('data-validate');
        
        // Required check
        if (field.hasAttribute('required') && !value) {
            this.showError(field, 'Este campo é obrigatório');
            return false;
        }
        
        // Email validation
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Email inválido');
                return false;
            }
        }
        
        // Custom validation patterns
        if (validation && value) {
            switch(validation) {
                case 'phone':
                    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                    if (!phoneRegex.test(value)) {
                        this.showError(field, 'Telefone inválido');
                        return false;
                    }
                    break;
                case 'cpf':
                    if (!this.validateCPF(value)) {
                        this.showError(field, 'CPF inválido');
                        return false;
                    }
                    break;
                case 'url':
                    try {
                        new URL(value);
                    } catch {
                        this.showError(field, 'URL inválida');
                        return false;
                    }
                    break;
            }
        }
        
        this.showSuccess(field);
        return true;
    }
    
    showError(field, message) {
        const group = field.closest('.form-group');
        if (group) {
            group.classList.add('error');
            group.classList.remove('success');
            
            let error = group.querySelector('.error-message');
            if (!error) {
                error = document.createElement('span');
                error.className = 'error-message';
                group.appendChild(error);
            }
            error.textContent = message;
        }
    }
    
    showSuccess(field) {
        const group = field.closest('.form-group');
        if (group) {
            group.classList.add('success');
            group.classList.remove('error');
            
            const error = group.querySelector('.error-message');
            if (error) {
                error.remove();
            }
        }
    }
    
    clearError(field) {
        const group = field.closest('.form-group');
        if (group) {
            group.classList.remove('error', 'success');
            const error = group.querySelector('.error-message');
            if (error) {
                error.remove();
            }
        }
    }
    
    validateCPF(cpf) {
        cpf = cpf.replace(/[^\d]/g, '');
        if (cpf.length !== 11) return false;
        
        // CPF validation logic (simplified)
        return true;
    }
}

// Lazy Loading
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            this.images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            this.images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
}

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
    // Initialize component system
    window.componentSystem = new ComponentSystem();
    
    // Initialize form validators
    document.querySelectorAll('form[data-validate]').forEach(form => {
        new FormValidator(form);
    });
    
    // Initialize lazy loading
    new LazyLoader();
});

// Export for use in other scripts
window.ComponentSystem = ComponentSystem;
window.FormValidator = FormValidator;
window.LazyLoader = LazyLoader;