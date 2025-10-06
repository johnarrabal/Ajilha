// Function to shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Function to randomize associate cards order
function randomizeAssociateCards() {
    const grid = document.getElementById('associados-grid');
    if (!grid) return;
    
    // Get all associate cards
    const cards = Array.from(grid.querySelectorAll('.associado-card'));
    
    // Shuffle the cards
    const shuffledCards = shuffleArray(cards);
    
    // Clear the grid
    grid.innerHTML = '';
    
    // Add shuffled cards back to the grid with animation delay
    shuffledCards.forEach((card, index) => {
        // Add a slight delay for each card to create a staggered animation effect
        setTimeout(() => {
            grid.appendChild(card);
            card.classList.add('fade-in');
        }, index * 50);
    });
}

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', (e) => {
        // Apenas fecha o menu se não for um link de dropdown
        if (!e.target.closest('.dropdown')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }));
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
});

// Track WhatsApp clicks (for analytics)
function trackWhatsAppClick(associateName) {
    console.log(`WhatsApp clicked for: ${associateName}`);
    // Here you could add Google Analytics or other tracking
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // ---- NOVA LÓGICA PARA O DROPDOWN NO MOBILE ----
    const dropdownItems = document.querySelectorAll('.nav-item.dropdown');

    dropdownItems.forEach(item => {
        const link = item.querySelector('a');
        link.addEventListener('click', (e) => {
            // Aplica a lógica de abrir/fechar apenas em telas mobile
            if (window.innerWidth <= 768) {
                e.preventDefault(); // Previne a navegação para href="#"
                item.classList.toggle('dropdown-open');
            }
        });
    });
    // ---- FIM DA NOVA LÓGICA ----

    // Observe sections for animations
    const sections = document.querySelectorAll('.sobre, .servicos, .contato, .cta-section, .galeria');
    sections.forEach(section => {
        observer.observe(section);
    
    
    // Randomize associate cards order on page load
    randomizeAssociateCards();});
    
    // Observe cards and features
    const cards = document.querySelectorAll('.servico-card, .feature, .contato-item, .associado-card, .galeria-item, .galeria-item-completa');
    cards.forEach(card => {
        observer.observe(card);
    });

    // Add animation delay to associate cards
    const associateCards = document.querySelectorAll('.associado-card');
    associateCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });

    // Initialize gallery functionality
    initGalleryFilters();
    initGalleryLightbox();
});

// Add loading state to buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('whatsapp-btn') || e.target.closest('.whatsapp-btn')) {
        const btn = e.target.classList.contains('whatsapp-btn') ? e.target : e.target.closest('.whatsapp-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Abrindo...';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.pointerEvents = 'auto';
        }, 2000);
    }
});

// Add hover effects to cards
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.associado-card')) {
        const card = e.target.closest('.associado-card');
        card.style.transform = 'translateY(-10px) scale(1.02)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.associado-card')) {
        const card = e.target.closest('.associado-card');
        card.style.transform = 'translateY(0) scale(1)';
    }
});

// Preload critical resources
function preloadResources() {
    // Preload Google Fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans:wght@300;400;600&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
    
    // Preload Font Awesome
    const faLink = document.createElement('link');
    faLink.rel = 'preload';
    faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
    faLink.as = 'style';
    document.head.appendChild(faLink);
}

// Initialize on page load
window.addEventListener('load', () => {
    preloadResources();
    
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
});

// Error handling for failed resource loads
window.addEventListener('error', (e) => {
    console.error('Resource failed to load:', e.target.src || e.target.href);
});

// Gallery filtering functionality
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filtro-btn');
    const galleryItems = document.querySelectorAll('.galeria-item-completa');

    if (filterButtons.length === 0 || galleryItems.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}



// Gallery lightbox functionality
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.galeria-item, .galeria-item-completa');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h3')?.textContent || 'Imagem';
            const description = item.querySelector('p')?.textContent || '';
            
            openLightbox(img.src, title, description);
        });
    });
}

function openLightbox(src, title, description) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="${src}" alt="${title}" class="lightbox-image">
            <div class="lightbox-info">
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        </div>
    `;
    
    // Add lightbox styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        position: relative;
        text-align: center;
    `;
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        z-index: 10001;
    `;
    
    const image = lightbox.querySelector('.lightbox-image');
    image.style.cssText = `
        max-width: 100%;
        max-height: 70vh;
        object-fit: contain;
        border-radius: 10px;
    `;
    
    const info = lightbox.querySelector('.lightbox-info');
    info.style.cssText = `
        color: white;
        margin-top: 1rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
    `;
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // Close lightbox events
    const closeLightbox = () => {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
    };
    
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}