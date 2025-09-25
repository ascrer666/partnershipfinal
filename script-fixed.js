// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Animate hamburger
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
});

// Smooth Scrolling - FIXED VERSION
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Skip smooth scrolling for form submission buttons
        if (this.closest('form')) return;
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header Background on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (!header) return;
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Partnership Form Handler
const contactFormEl = document.getElementById('contactForm');
if (contactFormEl) {
    contactFormEl.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Captcha validation first - SPAM PROTECTION - FIXED
        const captchaInput = document.querySelector('input[name="captcha"]');
        const captchaValue = captchaInput ? parseInt(captchaInput.value) : null;
        
        if (captchaValue !== 4) {
            showMessage("Please solve the math problem correctly: 2 + 2 = ?", "error");
            if (captchaInput) captchaInput.focus(); // NULL CHECK ADDED
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
        }
        
        try {
            // Collect form data
            const formData = new FormData(this);
            
            // Send request to contact.php
            const response = await fetch('contact.php', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                showMessage("Your partnership application has been submitted successfully! We will contact you within 24 hours.", "success");
                this.reset(); // Clear form
            } else {
                showMessage(data.message || "There was an error submitting your application. Please try again.", "error");
            }
            
        } catch (error) {
            console.error('Submission error:', error);
            showMessage("There was an error submitting your application. Please try again.", "error");
        } finally {
            // Restore button state
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    });
}

// Message Display Function
function showMessage(message, type = 'info') {
    // Remove existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.innerHTML = `
        <span class="message-icon">
            ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
        </span>
        <span class="message-text">${message}</span>
    `;
    
    // Insert message after form
    const form = document.getElementById('contactForm');
    if (form) {
        form.parentNode.insertBefore(messageDiv, form.nextSibling);
        
        // Auto remove success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 5000);
        }
        
        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Animation on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.section, .card, .feature-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
document.addEventListener('DOMContentLoaded', animateOnScroll);

// Navigation Highlight on Scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu && hamburger && navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Lazy Loading for Images (Performance)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Virtual Tour Modal Functions
function openVirtualTour() {
    const modal = document.getElementById('virtualTourModal');
    const iframe = document.getElementById('virtualTourFrame');
    
    if (modal && iframe) {
        // Set virtual tour URL - Quartz Clinique real tour
        iframe.src = 'https://www.quartzclinique.com/sanaltur/'; // Real Quartz Clinique virtual tour
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        console.log('Virtual tour açıldı'); // Debug
        
        // Focus management for accessibility
        modal.focus();
    }
}

function closeVirtualTour() {
    const modal = document.getElementById('virtualTourModal');
    const iframe = document.getElementById('virtualTourFrame');
    
    if (modal && iframe) {
        modal.style.display = 'none';
        iframe.src = ''; // Stop loading/playing tour
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Gallery Lightbox Functions
function openGalleryLightbox(imageSrc, imageAlt = '') {
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImage = document.getElementById('galleryLightboxImage');
    const lightboxTitle = document.getElementById('galleryLightboxTitle');
    
    if (lightbox && lightboxImage) {
        // TİMİNG FİX: Önce image load et sonra göster
        lightboxImage.onload = function() {
            lightbox.style.display = 'flex';
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            console.log('Modal açıldı:', imageSrc); // Debug
            
            // Focus management
            lightbox.focus();
        };
        
        lightboxImage.src = imageSrc;
        lightboxImage.alt = imageAlt;
        if (lightboxTitle) {
            lightboxTitle.textContent = imageAlt;
        }
    }
}

function closeGalleryLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    
    if (lightbox) {
        lightbox.style.display = 'none';
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        console.log('Modal kapatıldı'); // Debug
    }
}

// Gallery Item Click Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const fullImageSrc = this.getAttribute('data-full');
            const imageAlt = this.querySelector('img')?.alt || 'Clinic Photo';
            
            if (fullImageSrc) {
                openGalleryLightbox(fullImageSrc, imageAlt);
                console.log('Modal açılıyor:', fullImageSrc); // Debug
            }
        });
        
        // Keyboard support
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Close lightbox events
    const lightboxClose = document.getElementById('galleryLightboxClose');
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeGalleryLightbox);
    }
    
    // Close on background click
    const lightbox = document.getElementById('galleryLightbox');
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === this) {
                closeGalleryLightbox();
            }
        });
    }
    
    // Keyboard navigation for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeGalleryLightbox();
            closeVirtualTour();
        }
    });
});

// Virtual Tour Modal Events
document.addEventListener('DOMContentLoaded', function() {
    // Virtual tour modal close events
    const virtualModal = document.getElementById('virtualTourModal');
    if (virtualModal) {
        // Close on background click
        virtualModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeVirtualTour();
            }
        });
    }
});

// TO TOP BUTTON - SADECE BU EKLENDİ, DİĞER SİSTEMLERE DOKUNULMADI
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('backToTop');
    if (backToTopButton) {
        // Show/hide based on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        // Click to scroll to top
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

console.log('🚀 Quartz Clinique Partnership - Script Loaded Successfully (FIXED VERSION WITH MODALS)');