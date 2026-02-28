// ========================================
// Navigation Functionality
// ========================================

// Get navigation elements
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        // Only prevent default for anchor links (not external pages like contact.html)
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section, .cta-section');
    
    // Check if we're at the bottom of the page
    const isBottom = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 100;
    
    if (isBottom) {
        // If at bottom, activate Contact
        current = 'contact';
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        // Check if it's an anchor link
        if (href.startsWith('#')) {
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        } 
        // Check if it's contact.html and current section is contact
        else if (href === 'contact.html' && current === 'contact') {
            link.classList.add('active');
        }
    });
});

// ========================================
// Works Filter Functionality
// ========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');

// Pagination variables
let currentPage = 1;
const itemsPerPage = 6;
let currentFilter = 'all';

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        currentFilter = button.getAttribute('data-filter');
        currentPage = 1; // Reset to page 1 when filter changes
        
        // Save navigation state
        saveNavigationState(currentFilter, currentPage);
        
        displayWorks();
    });
});

// Work item click - save work ID and navigation state
workItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const workId = item.getAttribute('data-work-id');
        if (workId) {
            saveCurrentWork(workId);
            saveNavigationState(currentFilter, currentPage);
        }
    });
});

// ========================================
// Pagination Functionality
// ========================================

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageSpan = document.querySelector('.current-page');
const totalPagesSpan = document.querySelector('.total-pages');

function displayWorks() {
    // Get filtered items
    const filteredItems = Array.from(workItems).filter(item => {
        const categories = item.getAttribute('data-category');
        return currentFilter === 'all' || categories.includes(currentFilter);
    });
    
    // Calculate pagination
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    
    // Hide all items first
    workItems.forEach(item => {
        item.style.display = 'none';
        item.classList.add('hide');
    });
    
    // Show current page items
    filteredItems.slice(indexOfFirstItem, indexOfLastItem).forEach(item => {
        item.style.display = 'block';
        setTimeout(() => {
            item.classList.remove('hide');
        }, 10);
    });
    
    // Update pagination UI
    if (currentPageSpan) currentPageSpan.textContent = currentPage;
    if (totalPagesSpan) totalPagesSpan.textContent = totalPages;
    
    // Update button states
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    if (nextBtn) {
        nextBtn.disabled = currentPage >= totalPages || filteredItems.length === 0;
    }
    
    // Scroll to works section
    const worksSection = document.getElementById('works');
    if (worksSection) {
        const offsetTop = worksSection.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Previous button
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayWorks();
        }
    });
}

// Next button
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        const filteredItems = Array.from(workItems).filter(item => {
            const categories = item.getAttribute('data-category');
            return currentFilter === 'all' || categories.includes(currentFilter);
        });
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        
        if (currentPage < totalPages) {
            currentPage++;
            displayWorks();
        }
    });
}

// Initial display
displayWorks();


// Contact form functionality is now on contact.html page
// This section has been removed from index.html

// ========================================
// Scroll Animations
// ========================================

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to work items
workItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Apply animation to about section
const aboutContent = document.querySelector('.about-content');
if (aboutContent) {
    aboutContent.style.opacity = '0';
    aboutContent.style.transform = 'translateY(30px)';
    aboutContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(aboutContent);
}

// Apply animation to contact section
const contactContent = document.querySelector('.contact-content');
if (contactContent) {
    contactContent.style.opacity = '0';
    contactContent.style.transform = 'translateY(30px)';
    contactContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(contactContent);
}

// ========================================
// Scroll to Top on Page Load
// ========================================

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ========================================
// Image Placeholder Click Handler (Optional)
// ========================================

// This section can be used to add modal functionality for work items
workItems.forEach(item => {
    item.addEventListener('click', () => {
        // You can add modal functionality here to show larger images or more details
        console.log('Work item clicked:', item.querySelector('.work-title').textContent);
        
        // Example: You could implement a lightbox or modal here
        // For now, this is just a placeholder for future functionality
    });
});

// ========================================
// Dynamic Year in Footer
// ========================================

const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer p');
if (footerText) {
    footerText.textContent = `© ${currentYear} Portfolio. All rights reserved.`;
}

// ========================================
// Utility Functions
// ========================================

// Debounce function for performance optimization
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Throttle function for scroll events
function throttle(func, delay = 100) {
    let lastCall = 0;
    return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
}

// Apply throttle to scroll event for better performance
const handleScroll = throttle(() => {
    // Scroll handling logic is already implemented above
    // This is just a performance optimization wrapper
}, 100);

window.addEventListener('scroll', handleScroll);

console.log('Portfolio website initialized successfully!');