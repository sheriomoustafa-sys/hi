// Course Page Interactive Functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all interactive features
    initEnrollButtons();
    initCardAnimations();
    initAccessibilityFeatures();
    initLoadingStates();
    
    // Enroll button functionality
    function initEnrollButtons() {
        const enrollButtons = document.querySelectorAll('.enroll-btn');
        
        enrollButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const courseCard = this.closest('.course-card');
                const courseTitle = courseCard.querySelector('.course-title').textContent;
                
                // Add loading state
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                
                // Simulate enrollment process
                setTimeout(() => {
                    showEnrollmentModal(courseTitle);
                    this.classList.remove('loading');
                    this.innerHTML = 'Enroll now <i class="fas fa-arrow-left"></i>';
                }, 1500);
            });
        });
    }
    
    // Enhanced card hover animations
    function initCardAnimations() {
        const cards = document.querySelectorAll('.course-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-15px) scale(1.02)';
                
                // Add glow effect
                const glow = document.createElement('div');
                glow.className = 'card-glow';
                glow.style.cssText = `
                    position: absolute;
                    top: -5px;
                    left: -5px;
                    right: -5px;
                    bottom: -5px;
                    background: linear-gradient(45deg, #2563eb, #3b82f6, #2563eb);
                    border-radius: 25px;
                    z-index: -1;
                    opacity: 0.3;
                    filter: blur(10px);
                    animation: glowPulse 2s ease-in-out infinite;
                `;
                
                this.appendChild(glow);
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
                const glow = this.querySelector('.card-glow');
                if (glow) {
                    glow.remove();
                }
            });
        });
    }
    
    // Accessibility enhancements
    function initAccessibilityFeatures() {
        // Add keyboard navigation
        const cards = document.querySelectorAll('.course-card');
        
        cards.forEach((card, index) => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'article');
            card.setAttribute('aria-labelledby', `course-title-${index}`);
            
            const title = card.querySelector('.course-title');
            title.id = `course-title-${index}`;
            
            // Keyboard navigation
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const enrollBtn = this.querySelector('.enroll-btn');
                    enrollBtn.click();
                }
            });
        });
        
        // Add ARIA labels for prices and ratings
        document.querySelectorAll('.price').forEach(price => {
            price.setAttribute('aria-label', `Course price: ${price.textContent}`);
        });
        
        document.querySelectorAll('.stars').forEach(rating => {
            const ratingValue = rating.textContent.split('★')[1].trim();
            rating.setAttribute('aria-label', `Rating: ${ratingValue} out of 5 stars`);
        });
    }
    
    // Loading states management
    function initLoadingStates() {
        // Add intersection observer for smooth loading
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        document.querySelectorAll('.course-card').forEach(card => {
            observer.observe(card);
        });
    }
    
    // Enrollment modal
    function showEnrollmentModal(courseTitle) {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // Create modal content
        const modal = document.createElement('div');
        modal.className = 'enrollment-modal';
        modal.style.cssText = `
            background: white;
            border-radius: 20px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            text-align: center;
            transform: scale(0.8);
            transition: transform 0.3s ease;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        `;
        
        modal.innerHTML = `
            <div class="modal-icon" style="font-size: 3rem; color: #22c55e; margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: #1f2937;">
                Enrollment Successful!
            </h3>
            <p style="color: #6b7280; margin-bottom: 2rem;">
                You have successfully enrolled in <strong>${courseTitle}</strong>. 
                Check your email for course access details.
            </p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="modal-btn primary" style="
                    background: #2563eb;
                    color: white;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">Go to Dashboard</button>
                <button class="modal-btn secondary" style="
                    background: #f3f4f6;
                    color: #374151;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                ">Continue Browsing</button>
            </div>
        `;
        
        modalOverlay.appendChild(modal);
        document.body.appendChild(modalOverlay);
        
        // Animate modal in
        requestAnimationFrame(() => {
            modalOverlay.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        });
        
        // Close modal functionality
        const closeModal = () => {
            modalOverlay.style.opacity = '0';
            modal.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(modalOverlay);
            }, 300);
        };
        
        // Event listeners for closing
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
        
        modal.querySelector('.secondary').addEventListener('click', closeModal);
        modal.querySelector('.primary').addEventListener('click', () => {
            closeModal();
            // Simulate navigation to dashboard
            showNotification('Redirecting to dashboard...', 'info');
        });
        
        // Close on escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }
    
    // Notification system
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-weight: 600;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Search functionality (if needed)
    function initSearch() {
        const searchInput = document.getElementById('course-search');
        if (!searchInput) return;
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const cards = document.querySelectorAll('.course-card');
            
            cards.forEach(card => {
                const title = card.querySelector('.course-title').textContent.toLowerCase();
                const description = card.querySelector('.course-description').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Performance optimization
    function optimizeImages() {
        const images = document.querySelectorAll('.course-image img');
        
        images.forEach(img => {
            img.loading = 'lazy';
            
            // Add error handling
            img.addEventListener('error', function() {
                this.style.display = 'none';
            });
        });
    }
    
    // Initialize additional features
    initSearch();
    optimizeImages();
    
    // Add CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes glowPulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
        }
        
        .animate-in {
            animation: fadeInUp 0.6s ease forwards !important;
        }
        
        .modal-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        
        .notification {
            animation: slideInRight 0.3s ease;
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
});

// Utility functions
const CourseUtils = {
    // Format price
    formatPrice: (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price);
    },
    
    // Get course data
    getCourseData: (card) => {
        return {
            title: card.querySelector('.course-title').textContent,
            description: card.querySelector('.course-description').textContent,
            price: card.querySelector('.price').textContent,
            rating: card.querySelector('.stars').textContent
        };
    },
    
    // Analytics tracking (placeholder)
    trackEnrollment: (courseTitle) => {
        console.log(`Enrollment tracked for: ${courseTitle}`);
        // Integration with analytics services would go here
    }
};