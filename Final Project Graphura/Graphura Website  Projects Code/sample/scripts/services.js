// Image Slider Animation
document.addEventListener('DOMContentLoaded', function() {
    const sliderItems = document.querySelectorAll('.slider-item');
    
    // Add click event for mobile devices
    sliderItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                // Toggle active state on mobile
                const isActive = this.classList.contains('active');
                
                // Remove active class from all items
                sliderItems.forEach(sliderItem => {
                    sliderItem.classList.remove('active');
                });
                
                // Add active class to clicked item if it wasn't active
                if (!isActive) {
                    this.classList.add('active');
                }
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Remove active class on desktop
            sliderItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
});

// Add this CSS for mobile active state
const style = document.createElement('style');
style.textContent = `
    @media screen and (max-width: 768px) {
        .slider-item.active {
            flex: 3 !important;
            filter: grayscale(0) brightness(1) !important;
            transform: scale(1.02) !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5) !important;
        }
        
        .slider-item.active .slider-content {
            transform: translateY(0) !important;
            opacity: 1 !important;
        }
    }
`;
document.head.appendChild(style);


// Enhanced hover effects for pricing cards
document.addEventListener('DOMContentLoaded', function() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Button click effects
    const planButtons = document.querySelectorAll('.plan-btn');
    
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: ${x}px;
                top: ${y}px;
                width: ${size}px;
                height: ${size}px;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);