// ===== MÓDULOS JAVASCRIPT =====

// Carousel Functionality
class Carousel {
    constructor(element) {
        this.carousel = element;
        this.slides = element.querySelectorAll('.carousel-slide');
        this.indicators = element.querySelectorAll('.indicator');
        this.currentSlide = 0;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        this.showSlide(0);
        this.startAutoplay();
    }
    
    showSlide(index) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        // Hide current slide
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');
        
        // Show new slide
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
        
        setTimeout(() => {
            this.isTransitioning = false;
        }, 500);
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(next);
    }
    
    prevSlide() {
        const prev = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
        this.showSlide(prev);
    }
    
    startAutoplay() {
        this.autoplayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
        }
    }
}

// Global carousel functions
window.nextSlide = function(carouselId) {
    const carousel = document.getElementById(carouselId);
    if (carousel && carousel.carouselInstance) {
        carousel.carouselInstance.nextSlide();
    }
};

window.prevSlide = function(carouselId) {
    const carousel = document.getElementById(carouselId);
    if (carousel && carousel.carouselInstance) {
        carousel.carouselInstance.prevSlide();
    }
};

window.currentSlide = function(carouselId, slideIndex) {
    const carousel = document.getElementById(carouselId);
    if (carousel && carousel.carouselInstance) {
        carousel.carouselInstance.showSlide(slideIndex - 1);
    }
};

// Tab Functionality
window.openTab = function(evt, tabName) {
    const tabContent = document.querySelectorAll('.tab-pane');
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    // Hide all tab content
    tabContent.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all buttons
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Show selected tab content
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');
};

// Accordion Functionality
window.toggleAccordion = function(header) {
    const item = header.parentElement;
    const content = item.querySelector('.accordion-content');
    const icon = header.querySelector('i');
    
    // Close all other accordion items
    const allItems = document.querySelectorAll('.accordion-item');
    allItems.forEach(otherItem => {
        if (otherItem !== item) {
            const otherContent = otherItem.querySelector('.accordion-content');
            const otherHeader = otherItem.querySelector('.accordion-header');
            const otherIcon = otherHeader.querySelector('i');
            
            otherContent.classList.remove('active');
            otherHeader.classList.remove('active');
            if (otherIcon) {
                otherIcon.style.transform = 'rotate(0deg)';
            }
        }
    });
    
    // Toggle current item
    const isActive = content.classList.contains('active');
    
    if (isActive) {
        content.classList.remove('active');
        header.classList.remove('active');
        if (icon) {
            icon.style.transform = 'rotate(0deg)';
        }
    } else {
        content.classList.add('active');
        header.classList.add('active');
        if (icon) {
            icon.style.transform = 'rotate(180deg)';
        }
    }
};

// Gallery and Lightbox
class Gallery {
    constructor() {
        this.lightbox = null;
        this.currentImage = 0;
        this.images = [];
        this.init();
    }
    
    init() {
        this.createLightbox();
        this.bindEvents();
    }
    
    createLightbox() {
        this.lightbox = document.createElement('div');
        this.lightbox.className = 'lightbox';
        this.lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="" alt="">
                <button class="lightbox-close" onclick="gallery.closeLightbox()">&times;</button>
                <button class="lightbox-prev" onclick="gallery.prevImage()">‹</button>
                <button class="lightbox-next" onclick="gallery.nextImage()">›</button>
            </div>
        `;
        document.body.appendChild(this.lightbox);
    }
    
    bindEvents() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        this.images = Array.from(galleryItems).map(item => {
            const img = item.querySelector('img');
            return {
                src: img.src,
                alt: img.alt
            };
        });
        
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });
        
        // Close lightbox when clicking outside
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.classList.contains('show')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeLightbox();
                        break;
                    case 'ArrowLeft':
                        this.prevImage();
                        break;
                    case 'ArrowRight':
                        this.nextImage();
                        break;
                }
            }
        });
    }
    
    openLightbox(index) {
        this.currentImage = index;
        this.updateImage();
        this.lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    closeLightbox() {
        this.lightbox.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    
    updateImage() {
        const img = this.lightbox.querySelector('img');
        img.src = this.images[this.currentImage].src;
        img.alt = this.images[this.currentImage].alt;
    }
    
    nextImage() {
        this.currentImage = (this.currentImage + 1) % this.images.length;
        this.updateImage();
    }
    
    prevImage() {
        this.currentImage = this.currentImage === 0 ? this.images.length - 1 : this.currentImage - 1;
        this.updateImage();
    }
}

// Navigation Drawer
class Drawer {
    constructor(element) {
        this.drawer = element;
        this.overlay = document.querySelector('.drawer-overlay');
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Close drawer when clicking overlay
        if (this.overlay) {
            this.overlay.addEventListener('click', () => {
                this.close();
            });
        }
        
        // Close drawer with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.drawer.classList.contains('open')) {
                this.close();
            }
        });
    }
    
    open() {
        this.drawer.classList.add('open');
        if (this.overlay) {
            this.overlay.classList.add('show');
        }
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.drawer.classList.remove('open');
        if (this.overlay) {
            this.overlay.classList.remove('show');
        }
        document.body.style.overflow = 'auto';
    }
    
    toggle() {
        if (this.drawer.classList.contains('open')) {
            this.close();
        } else {
            this.open();
        }
    }
}

// Stepper
class Stepper {
    constructor(element) {
        this.stepper = element;
        this.steps = element.querySelectorAll('.step');
        this.currentStep = 0;
        this.init();
    }
    
    init() {
        this.updateSteps();
    }
    
    next() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.updateSteps();
        }
    }
    
    prev() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.updateSteps();
        }
    }
    
    goToStep(stepIndex) {
        if (stepIndex >= 0 && stepIndex < this.steps.length) {
            this.currentStep = stepIndex;
            this.updateSteps();
        }
    }
    
    updateSteps() {
        this.steps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            
            if (index < this.currentStep) {
                step.classList.add('completed');
            } else if (index === this.currentStep) {
                step.classList.add('active');
            }
        });
    }
}

// Data Table with Search and Sort
class DataTable {
    constructor(element) {
        this.table = element;
        this.tbody = element.querySelector('tbody');
        this.rows = Array.from(this.tbody.querySelectorAll('tr'));
        this.originalRows = [...this.rows];
        this.init();
    }
    
    init() {
        this.addSortingToHeaders();
        this.addSearchFunctionality();
    }
    
    addSortingToHeaders() {
        const headers = this.table.querySelectorAll('th');
        headers.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => {
                this.sortByColumn(index);
            });
        });
    }
    
    addSearchFunctionality() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.search(e.target.value);
            });
        }
    }
    
    sortByColumn(columnIndex) {
        const isAscending = !this.table.classList.contains(`sort-${columnIndex}-desc`);
        
        // Remove all sort classes
        this.table.className = this.table.className.replace(/sort-\d+-\w+/g, '');
        
        // Add new sort class
        this.table.classList.add(`sort-${columnIndex}-${isAscending ? 'asc' : 'desc'}`);
        
        // Sort rows
        this.rows.sort((a, b) => {
            const aText = a.cells[columnIndex].textContent.trim();
            const bText = b.cells[columnIndex].textContent.trim();
            
            const aValue = isNaN(aText) ? aText : parseFloat(aText);
            const bValue = isNaN(bText) ? bText : parseFloat(bText);
            
            if (aValue < bValue) return isAscending ? -1 : 1;
            if (aValue > bValue) return isAscending ? 1 : -1;
            return 0;
        });
        
        // Reorder DOM
        this.rows.forEach(row => this.tbody.appendChild(row));
    }
    
    search(query) {
        const filteredRows = this.originalRows.filter(row => {
            const text = row.textContent.toLowerCase();
            return text.includes(query.toLowerCase());
        });
        
        // Clear tbody
        this.tbody.innerHTML = '';
        
        // Add filtered rows
        filteredRows.forEach(row => this.tbody.appendChild(row));
        
        this.rows = filteredRows;
    }
}

// Initialize modules when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Carousels
    document.querySelectorAll('.carousel').forEach(carousel => {
        carousel.carouselInstance = new Carousel(carousel);
    });
    
    // Initialize Gallery
    if (document.querySelector('.gallery')) {
        window.gallery = new Gallery();
    }
    
    // Initialize Drawers
    document.querySelectorAll('.drawer').forEach(drawer => {
        drawer.drawerInstance = new Drawer(drawer);
    });
    
    // Initialize Steppers
    document.querySelectorAll('.stepper').forEach(stepper => {
        stepper.stepperInstance = new Stepper(stepper);
    });
    
    // Initialize Data Tables
    document.querySelectorAll('.data-table').forEach(table => {
        table.dataTableInstance = new DataTable(table);
    });
});

// Export classes for global use
window.UIModules = {
    Carousel,
    Gallery,
    Drawer,
    Stepper,
    DataTable
};