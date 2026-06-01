// Beautiful User-Friendly Animations for VK Furniture Website
// Elegant animations that match the navbar color scheme

document.addEventListener('DOMContentLoaded', function() {
    initializeBeautifulAnimations();
    setupSmoothScrollAnimations();
    setupElegantLoadingEffects();
    setupUserFriendlyInteractions();
});

// Initialize all beautiful animations
function initializeBeautifulAnimations() {
    console.log('✨ Initializing beautiful user-friendly animations...');

    // Add elegant animation classes to elements
    addElegantAnimationClasses();

    // Setup smooth intersection observer
    setupSmoothIntersectionObserver();

    // Setup navbar color-themed interactions
    setupNavbarThemedAnimations();

    // Setup gentle stagger animations
    setupGentleStaggerAnimations();
}

// Add elegant animation classes to elements
function addElegantAnimationClasses() {
    // Banner content with gentle animations
    const bannerH1 = document.querySelector('.banner .content h1');
    const bannerP = document.querySelector('.banner .content p');
    const bannerBtn = document.querySelector('#bannerbtn');

    if (bannerH1) {
        bannerH1.classList.add('gentle-fade-in');
        bannerH1.style.animationDelay = '0.2s';
    }
    if (bannerP) {
        bannerP.classList.add('gentle-fade-in');
        bannerP.style.animationDelay = '0.5s';
    }
    if (bannerBtn) {
        bannerBtn.classList.add('gentle-fade-in');
        bannerBtn.style.animationDelay = '0.8s';
    }

    // Product cards with elegant reveal
    const productCards = document.querySelectorAll('#product-cards .card');
    productCards.forEach((card, index) => {
        card.classList.add('card-loading', 'elegant-hover');
        card.style.animationDelay = `${index * 0.15}s`;
    });

    // Top cards with smooth animations
    const topCards = document.querySelectorAll('#top-cards .card');
    topCards.forEach((card, index) => {
        card.classList.add('elegant-hover');
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // Navbar with slide animation
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.add('navbar-slide');
    }
}

// Setup smooth intersection observer for scroll animations
function setupSmoothIntersectionObserver() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;

                // Add gentle animations based on element type
                if (element.classList.contains('card')) {
                    element.classList.add('gentle-fade-in');
                } else if (element.tagName === 'H1') {
                    element.classList.add('elegant-scale');
                } else if (element.tagName === 'H3') {
                    element.classList.add('smooth-slide-in');
                } else {
                    element.classList.add('gentle-fade-in');
                }

                // Add gentle stagger effect for multiple elements
                const siblings = element.parentElement?.children;
                if (siblings && siblings.length > 1) {
                    Array.from(siblings).forEach((sibling, index) => {
                        if (sibling !== element && !sibling.classList.contains('gentle-fade-in')) {
                            setTimeout(() => {
                                sibling.classList.add('gentle-fade-in');
                            }, index * 150);
                        }
                    });
                }

                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe elements with gentle animations
    const elementsToObserve = document.querySelectorAll('.card, h1, h3, .content, #offer, #about, #contact');
    elementsToObserve.forEach(el => observer.observe(el));
}

// Setup navbar-themed animations
function setupNavbarThemedAnimations() {
    // Add navbar color-themed elements
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(button => {
        if (!button.classList.contains('navbar-glow')) {
            button.classList.add('button-pulse');
        }
    });

    // Add gentle glow to important elements
    const importantElements = document.querySelectorAll('#bannerbtn button, #viewmorebtn');
    importantElements.forEach(element => {
        element.classList.add('gentle-glow');
    });
}

// Setup elegant loading effects
function setupElegantLoadingEffects() {
    // Smooth page entrance
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(10px)';

    setTimeout(() => {
        document.body.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    }, 100);

    // Elegant navbar entrance
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.transform = 'translateY(-100%)';
        navbar.style.opacity = '0';
        setTimeout(() => {
            navbar.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            navbar.style.transform = 'translateY(0)';
            navbar.style.opacity = '1';
        }, 200);
    }
}

// Setup user-friendly interactive elements
function setupUserFriendlyInteractions() {
    // Gentle button hover effects with navbar colors
    const buttons = document.querySelectorAll('button, .btn, #viewmorebtn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 8px 20px rgba(28, 28, 80, 0.2)';
            this.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });

    // Elegant card interactions
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Gentle glow effect with navbar colors
            this.style.boxShadow = '0 15px 35px rgba(28, 28, 80, 0.15)';
            this.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

            // Subtle content animation
            const cardBody = this.querySelector('.card-body');
            if (cardBody) {
                cardBody.style.transform = 'translateY(-2px)';
                cardBody.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const cardBody = this.querySelector('.card-body');
            if (cardBody) {
                cardBody.style.transform = 'translateY(0)';
            }
        });
    });

    // Gentle parallax effect
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const banners = document.querySelectorAll('.banner, .banner2');

                banners.forEach(banner => {
                    const rate = scrolled * -0.2; // Reduced for gentler effect
                    banner.style.transform = `translateY(${rate}px)`;
                });

                ticking = false;
            });
            ticking = true;
        }
    });

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add navbar glow effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.add('navbar-glow');
    }
}

// Setup gentle stagger animations
function setupGentleStaggerAnimations() {
    const productCards = document.querySelectorAll('#product-cards .card');

    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        card.classList.add('stagger-' + ((index % 8) + 1));
    });
}

// Add beautiful badges to products with navbar colors
function addBeautifulBadges() {
    const productCards = document.querySelectorAll('#product-cards .card');

    productCards.forEach((card, index) => {
        const price = card.querySelector('h5');
        if (price) {
            const priceText = price.textContent;
            const priceValue = parseInt(priceText.replace(/[^\d]/g, ''));

            // Add premium badge for expensive items (navbar color theme)
            if (priceValue > 50000) {
                const badge = document.createElement('div');
                badge.className = 'premium-badge';
                badge.textContent = 'PREMIUM';
                badge.style.background = 'linear-gradient(135deg, #1c1c50, #2a2a70)';
                card.style.position = 'relative';
                card.appendChild(badge);
            }

            // Add new badge for recent items
            if (index < 8) {
                const newBadge = document.createElement('div');
                newBadge.className = 'new-badge';
                newBadge.textContent = 'NEW';
                card.style.position = 'relative';
                card.appendChild(newBadge);
            }
        }
    });
}

// Gentle scroll animations
function gentleScrollAnimations() {
    const elements = document.querySelectorAll('.gentle-scroll-animate');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('gentle-fade-in');
        }
    });
}

// Add gentle scroll event listener
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(gentleScrollAnimations, 10);
});

// Initialize beautiful badges after DOM is loaded
setTimeout(addBeautifulBadges, 1200);

// Add text shine effect to headings
function addTextShineEffect() {
    const headings = document.querySelectorAll('h1, h2');
    headings.forEach(heading => {
        heading.addEventListener('mouseenter', function() {
            this.classList.add('text-shine');
        });
        heading.addEventListener('mouseleave', function() {
            this.classList.remove('text-shine');
        });
    });
}

// Initialize text shine effects
setTimeout(addTextShineEffect, 500);

// Export functions for use in other scripts
window.VKAnimations = {
    initializeBeautifulAnimations,
    addBeautifulBadges,
    gentleScrollAnimations,
    setupGentleStaggerAnimations
};

console.log('✨ VK Furniture Beautiful Animations Loaded Successfully!');
