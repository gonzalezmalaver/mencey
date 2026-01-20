/**
 * Mencey Capital Management SA - Main JavaScript
 * Handles navigation interactions and modal display
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const navItems = document.querySelectorAll('.nav-item');
    const modal = document.getElementById('hover-modal');
    const modalContent = document.getElementById('modal-content');
    const modalClose = modal.querySelector('.modal-close');
    
    // State
    let hideTimeout;
    let currentActiveItem = null;
    
    // Check if device is touch-enabled
    const isTouchDevice = () => {
        return ('ontouchstart' in window) || 
               (navigator.maxTouchPoints > 0) || 
               (navigator.msMaxTouchPoints > 0);
    };
    
    /**
     * Show modal with content
     * @param {string} targetId - ID of content to display
     */
    const showModal = (targetId) => {
        clearTimeout(hideTimeout);
        const info = document.getElementById(targetId);
        
        if (info) {
            modalContent.innerHTML = info.innerHTML;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
        }
    };
    
    /**
     * Hide modal with delay
     */
    const hideModal = () => {
        hideTimeout = setTimeout(() => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            currentActiveItem = null;
        }, 200);
    };
    
    /**
     * Close modal immediately
     */
    const closeModal = () => {
        clearTimeout(hideTimeout);
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        currentActiveItem = null;
    };
    
    /**
     * Toggle modal (for mobile/click events)
     * @param {string} targetId - ID of content to display
     */
    const toggleModal = (targetId) => {
        const isCurrentlyActive = modal.classList.contains('active') && 
                                  currentActiveItem === targetId;
        
        if (isCurrentlyActive) {
            closeModal();
        } else {
            showModal(targetId);
            currentActiveItem = targetId;
        }
    };
    
    // Setup navigation items
    navItems.forEach(item => {
        const targetId = item.getAttribute('data-target');
        
        if (!isTouchDevice()) {
            // Desktop: Use hover
            item.addEventListener('mouseenter', () => {
                showModal(targetId);
                currentActiveItem = targetId;
            });
            
            item.addEventListener('mouseleave', () => {
                hideModal();
            });
        }
        
        // Click event for both desktop and mobile
        item.addEventListener('click', (e) => {
            e.preventDefault();
            toggleModal(targetId);
        });
        
        // Keyboard accessibility
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleModal(targetId);
            }
            
            // Close with Escape key
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    });
    
    // Close button functionality
    if (modalClose) {
        modalClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeModal();
        });
    }
    
    // Keep modal open when hovering over it (desktop only)
    if (!isTouchDevice()) {
        modal.addEventListener('mouseenter', () => {
            clearTimeout(hideTimeout);
        });
        
        modal.addEventListener('mouseleave', () => {
            hideModal();
        });
    }
    
    // Close modal when clicking outside (mobile)
    if (isTouchDevice()) {
        modal.addEventListener('click', (e) => {
            // Only close if clicking the backdrop, not the content
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // Prevent clicks inside modal content from closing it
    modalContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // Close modal with Escape key (global)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Close modal on resize to prevent positioning issues
            if (modal.classList.contains('active')) {
                closeModal();
            }
        }, 250);
    });
    
    // Performance: Log load time in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        });
    }
});