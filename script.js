// Screen Management
const screens = {
    dashboard: document.getElementById('dashboard'),
    taskList: document.getElementById('task-list')
};

// Navigation Functions
function showScreen(screenId) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenId].classList.add('active');
}

// Tab Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Navigation tabs
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            navTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const tabType = this.dataset.tab;
            if (tabType === 'tasks') {
                showScreen('taskList');
            } else {
                // Handle other tabs (Project, Note)
                console.log(`Switched to ${tabType} tab`);
            }
        });
    });

    // Back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            showScreen('dashboard');
        });
    }

    // Bottom navigation
    const bottomNavItems = document.querySelectorAll('.nav-item');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function() {
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Handle different navigation items
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-home')) {
                showScreen('dashboard');
            } else if (icon.classList.contains('fa-calendar-alt')) {
                showScreen('taskList');
            } else if (icon.classList.contains('fa-bell')) {
                console.log('Notifications clicked');
            } else if (icon.classList.contains('fa-search')) {
                console.log('Search clicked');
            }
        });
    });

    // Date selector
    const dateOptions = document.querySelectorAll('.date-option');
    dateOptions.forEach(option => {
        option.addEventListener('click', function() {
            dateOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Project cards click handlers
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Project card clicked:', this.querySelector('.card-title').textContent);
            // Add project detail functionality here
        });
    });

    // Task items click handlers
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach(item => {
        item.addEventListener('click', function() {
            console.log('Task clicked:', this.querySelector('.task-title').textContent);
            // Add task detail functionality here
        });
    });

    // Floating action buttons
    const fabPrimary = document.querySelector('.fab-primary');
    const fabSecondary = document.querySelector('.fab-secondary');
    
    if (fabPrimary) {
        fabPrimary.addEventListener('click', function() {
            console.log('Primary FAB clicked - Add new task');
            // Add new task functionality
        });
    }
    
    if (fabSecondary) {
        fabSecondary.addEventListener('click', function() {
            console.log('Secondary FAB clicked - Help');
            // Add help functionality
        });
    }

    // Hamburger menu
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function() {
            console.log('Hamburger menu clicked');
            // Add side menu functionality
        });
    }

    // Profile icon
    const profileIcon = document.querySelector('.profile-icon');
    if (profileIcon) {
        profileIcon.addEventListener('click', function() {
            console.log('Profile clicked');
            // Add profile functionality
        });
    }

    // Task menu dots
    const taskMenus = document.querySelectorAll('.task-menu');
    taskMenus.forEach(menu => {
        menu.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Task menu clicked');
            // Add task menu functionality
        });
    });
});

// Sample data for dynamic content
const sampleProjects = [
    {
        title: "Project Z",
        subtitle: "Back End Development",
        date: "October 2020",
        icon: "fas fa-user"
    },
    {
        title: "Project X",
        subtitle: "UI Design",
        date: "November 2020",
        icon: "fas fa-user"
    }
];

const sampleTasks = [
    {
        title: "UI Developr",
        date: "2 days ago",
        icon: "fas fa-file-alt"
    },
    {
        title: "Dashboard",
        date: "4 days ago",
        icon: "fas fa-file-alt"
    },
    {
        title: "Landing Pa",
        date: "6 days ago",
        icon: "fas fa-file-alt"
    }
];

// Utility functions
function formatDate(date) {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
}

// Add smooth transitions
function addSmoothTransitions() {
    const style = document.createElement('style');
    style.textContent = `
        .screen {
            transition: opacity 0.3s ease-in-out;
        }
        .task-item, .project-card, .nav-tab, .date-option {
            transition: all 0.2s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    addSmoothTransitions();
    console.log('MSapp initialized successfully!');
});