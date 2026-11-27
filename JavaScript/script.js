// Modern Portfolio JavaScript — Refactored for New Design System

// DOM Elements
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item[data-category]');
const contactForm = document.getElementById('contact-form');
const lightbox = document.getElementById('portfolio-lightbox');
const lightboxBody = document.getElementById('lightbox-body');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
const scrollTopBtn = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.nav-link[href^="#"], .nav-drawer-link[href^="#"]');

// -----------------------------------------------------------------------
// NAVBAR: handled globally by /assets/js/smart-navbar.js (loaded in HTML)
// -----------------------------------------------------------------------

// Scroll-dependent helpers
let _scrollTicking = false;

const updateScrollButtons = (scrollTop) => {
    if (scrollTopBtn) {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // Show scroll-to-top when user reaches near bottom
        if (scrollTop + windowHeight >= documentHeight - 120) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
};

const handleScrollExtras = () => {
    const scrollY = window.scrollY;
    updateScrollButtons(scrollY);
    updateActiveNavLink();
};

const onScrollExtras = () => {
    if (!_scrollTicking) {
        window.requestAnimationFrame(() => {
            handleScrollExtras();
            _scrollTicking = false;
        });
        _scrollTicking = true;
    }
};

window.addEventListener('scroll', onScrollExtras, { passive: true });

// Cache section positions to prevent layout thrashing during scroll
let sectionPositions = [];

function cacheSectionPositions() {
    sectionPositions = [];
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        sectionPositions.push({
            id: section.getAttribute('id'),
            top: section.offsetTop,
            height: section.offsetHeight
        });
    });
}

// Initialize caching after DOM loads and on resize/load events
document.addEventListener('DOMContentLoaded', cacheSectionPositions);
window.addEventListener('resize', cacheSectionPositions);
window.addEventListener('load', cacheSectionPositions);

// Function to update active nav link based on cached scroll positions
function updateActiveNavLink() {
    const scrollPosition = (window.scrollY || window.pageYOffset || document.documentElement.scrollTop) + 150;

    sectionPositions.forEach(sec => {
        if (scrollPosition >= sec.top && scrollPosition < sec.top + sec.height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
                if (link.getAttribute('href') === `#${sec.id}`) {
                    link.classList.add('active');
                    link.setAttribute('aria-current', 'page');
                }
            });
        }
    });
}

// Initial calculation
cacheSectionPositions();
updateActiveNavLink();

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 90;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Celebration popup modal (newsletter success, etc.)
function showPopup({ title, text, type = 'success', button = 'Awesome!' }) {
    document.getElementById('popup-overlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'popup-overlay';
    overlay.className = 'popup-overlay';
    const ok = type === 'success';
    overlay.innerHTML = `
        <div class="popup-card" role="dialog" aria-modal="true" aria-label="${title}">
            <button class="popup-x" aria-label="Close">✕</button>
            <div class="popup-icon ${ok ? 'ok' : 'err'}">${ok ? '✓' : '!'}</div>
            <h3>${title}</h3>
            <p>${text}</p>
            <button class="btn btn-primary popup-btn">${button}</button>
        </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
        overlay.classList.add('hide');
        document.body.style.overflow = '';
        setTimeout(() => overlay.remove(), 300);
    };
    overlay.querySelector('.popup-x').addEventListener('click', close);
    overlay.querySelector('.popup-btn').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    const esc = (e) => {
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', esc);
        }
    };
    document.addEventListener('keydown', esc);
    if (ok) setTimeout(close, 7000);
}

// Newsletter signup (footer) — Supabase if configured, else mailto fallback.
async function handleNewsletterSubmit(form) {
    if (!form || form.dataset.nlBusy === '1') return;
    const nlEmail = form.querySelector('#newsletter-email');
    const nlMsg = form.querySelector('#newsletter-msg');
    const btn = form.querySelector('button[type="submit"]');
    const email = (nlEmail && nlEmail.value || '').trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (nlMsg) nlMsg.textContent = 'Please enter a valid email.';
        return;
    }
    form.dataset.nlBusy = '1';
    const btnOrig = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '...';
    }
    if (nlMsg) nlMsg.textContent = 'Joining...';
    const done = () => {
        form.dataset.nlBusy = '';
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = btnOrig;
        }
    };
    try {
        if (window.PortfolioDB && typeof window.PortfolioDB.subscribeNewsletter === 'function') {
            const res = await window.PortfolioDB.subscribeNewsletter(email);
            if (res && res.ok) {
                if (nlMsg) nlMsg.textContent = '';
                form.reset();
                done();
                showPopup({
                    title: "You're on the list! 🎉",
                    text: 'Welcome aboard! You will get one useful marketing & design tip every month. No spam, unsubscribe anytime.'
                });
                return;
            }
            if (res && res.reason === 'duplicate') {
                if (nlMsg) nlMsg.textContent = '';
                done();
                showPopup({
                    title: 'Already subscribed ✅',
                    text: 'This email is already on the list. Watch your inbox for the next tip!'
                });
                return;
            }
            if (res && res.reason === 'no-supabase') {
                if (nlMsg) nlMsg.textContent = 'Opening your mail app to confirm...';
                done();
                return;
            }
        }
        done();
        if (nlMsg) nlMsg.textContent = '';
        showPopup({
            type: 'error',
            title: 'Oops, something failed',
            text: 'Please try again — or message directly on <a href="https://wa.me/8801606096409" style="color:#9aa7ff;">WhatsApp</a>.'
        });
    } catch (err) {
        console.warn('Newsletter failed.', err);
        done();
        if (nlMsg) nlMsg.textContent = '';
        showPopup({
            type: 'error',
            title: 'Oops, something failed',
            text: 'Please try again — or message directly on <a href="https://wa.me/8801606096409" style="color:#9aa7ff;">WhatsApp</a>.'
        });
    }
}

document.addEventListener('submit', (e) => {
    const form = e.target && e.target.closest ? e.target.closest('#newsletter-form') : null;
    if (!form) return;
    e.preventDefault();
    handleNewsletterSubmit(form);
});

// Portfolio filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        // Add active class to clicked button
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        
        const filterValue = btn.getAttribute('data-filter');
        
        portfolioItems.forEach((item, index) => {
            const categories = item.getAttribute('data-category')?.split(' ') || [];
            const matches = filterValue === 'all' || categories.includes(filterValue);
            
            if (matches) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100 + (index * 50));
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Typing animation for hero section (language-aware: i18n.js sets window.__typingWords)
const TYPING_EN = ['Graphic Designer', 'Brand Identity Designer', 'Logo Designer', 'Print Designer', 'UI/UX Designer', 'Visual Designer', 'Vector Artist'];
let _typeWord = 0;
let _typeChar = 0;
let _typeDeleting = false;

function typeWriter() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;

    const words = window.__typingWords || TYPING_EN;
    _typeWord = _typeWord % words.length;
    const currentWord = words[_typeWord];
    
    if (_typeDeleting) {
        typingText.textContent = currentWord.substring(0, _typeChar - 1);
        _typeChar--;
    } else {
        typingText.textContent = currentWord.substring(0, _typeChar + 1);
        _typeChar++;
    }
    
    let typeSpeed = _typeDeleting ? 100 : 150;
    
    if (!_typeDeleting && _typeChar === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        _typeDeleting = true;
    } else if (_typeDeleting && _typeChar === 0) {
        _typeDeleting = false;
        _typeWord = (_typeWord + 1) % words.length;
        typeSpeed = 500; // Pause before next word
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Restart typing from first word when language changes
window.addEventListener('portfolio-lang-change', () => {
    _typeWord = 0;
    _typeChar = 0;
    _typeDeleting = false;
});

// Start typing animation after page load
setTimeout(typeWriter, 1000);

// Contact form handling
if (contactForm) {
    // Floating label validation
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('error');
                const formGroup = this.closest('.form-group');
                if (formGroup) formGroup.classList.add('has-error');
            } else {
                this.classList.remove('error');
                const formGroup = this.closest('.form-group');
                if (formGroup) formGroup.classList.remove('has-error');
            }
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error') && this.value.trim()) {
                this.classList.remove('error');
                const formGroup = this.closest('.form-group');
                if (formGroup) formGroup.classList.remove('has-error');
            }
        });
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Validate required fields
        let isValid = true;
        formInputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                input.classList.add('error');
                const formGroup = input.closest('.form-group');
                if (formGroup) formGroup.classList.add('has-error');
                isValid = false;
            }
        });
        
        if (!isValid) return;
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1"/></svg> <span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Create FormData object
        const formData = new FormData(this);

        // Backup to Supabase (fire-and-forget, never blocks Formspree)
        try {
            const fd = {
                name: (formData.get('name') || '').toString(),
                email: (formData.get('_replyto') || formData.get('email') || '').toString(),
                service: (formData.get('service') || '').toString(),
                message: (formData.get('message') || '').toString()
            };
            if (window.PortfolioDB && typeof window.PortfolioDB.saveLeadBackup === 'function') {
                window.PortfolioDB.saveLeadBackup(fd);
            }
        } catch (backupErr) {
            console.warn('Lead backup skipped.', backupErr);
        }

        // Submit form to Formspree
        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Success - redirect to thank you page
                window.location.href = 'thank-you.html';
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Sorry, there was an error sending your message. Please try again or email me directly.', 'error');
            
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                ${type === 'success' ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>' : 
                 type === 'error' ? '<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>' : 
                 '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'}
            </svg>
            <span>${message}</span>
        </div>
        <button class="notification-close" aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-content { display: flex; align-items: center; gap: 0.5rem; flex: 1; }
            .notification-close { background: none; border: none; color: white; cursor: pointer; padding: 0.25rem; border-radius: 4px; transition: background 0.2s; }
            .notification-close:hover { background: rgba(255, 255, 255, 0.2); }
            .spin { animation: spin 1s linear infinite; }
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) notification.parentNode.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) notification.parentNode.removeChild(notification);
            }, 300);
        }
    }, 5000);
}

// Scroll to top button
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .skill-category, .achievement-card, .experience-card, .blog-card, .contact-method');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Performance optimization: Lazy loading for images
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

lazyImages.forEach(img => imageObserver.observe(img));

// Portfolio Lightbox
const caseStudies = {
    "Bangladesh Premium Typography Poster": {
        tags: ["Typography", "Poster Design", "Brand Identity"],
        image: "https://mir-s3-cdn-cf.behance.net/projects/404/2d1f74251324249.Y3JvcCwxMzA5LDEwMjQsMTEzLDA.png",
        challenge: "Create a premium Bengali + English typography poster that celebrates Bangladeshi identity without looking cliché — usable for branding, apparel, and social campaigns.",
        solution: "Built custom 'বাংলাদেশ' lettering in Illustrator with flat vector style. Wove in Martyrs Memorial, Padma Bridge, Bengal Tiger and Alpana motifs in red-green palette. Delivered fully scalable SVG-ready files, screen-print compatible.",
        resultsVal: "Pride Of Bangladesh",
        resultsLabel: "আমার অহংকার, আমার বাংলাদেশ",
        metrics: [
            "100% vector, scalable from social post to billboard",
            "Bilingual lockup: Bengali display + English support text",
            "Live on Behance: <a href='https://www.behance.net/gallery/251324249/Bangladesh-Premium-Typography-Poster-Design' target='_blank' rel='noopener'>View case study ↗</a>",
            "Licensable versions on <a href='https://stock.adobe.com/contributor/213399341/maruf' target='_blank' rel='noopener'>Adobe Stock ↗</a>"
        ],
        tools: ["Adobe Illustrator", "Typography Grids", "Vector Art"]
    },
    "Squid Cove Pottery Logo Design": {
        tags: ["Logo Design", "Brand Identity", "Illustrator"],
        image: "https://mir-s3-cdn-cf.behance.net/projects/404/a0f36c249038509.Y3JvcCwyMDQ4LDE2MDEsMCwyMjM.png",
        challenge: "A pottery brand needed a hand-crafted yet clean logomark that works on clay stamps, packaging, and website — memorable at 16px favicon and at shop signage.",
        solution: "Designed custom logomark with organic curves + strong geometry. Tested light/dark versions, built mini brand sheet with clearspace and color usage.",
        resultsVal: "100% Vector",
        resultsLabel: "AI / EPS / SVG Delivered",
        metrics: [
            "Custom mark drawn from scratch — no template",
            "Legibility tested from favicon to signage",
            "Live on Behance: <a href='https://www.behance.net/gallery/249038509/LOGO-Design-Squid-Cove-Pottery' target='_blank' rel='noopener'>View case study ↗</a>"
        ],
        tools: ["Adobe Illustrator", "Grid Geometry", "Brand Sheet"]
    },
    "Custom T-Shirt Design": {
        tags: ["Apparel", "Print Design", "Mockup"],
        image: "https://mir-s3-cdn-cf.behance.net/projects/404/ad7143249038405.Y3JvcCwxMDI0LDgwMCwwLDExMQ.png",
        challenge: "Create a screen-print ready T-shirt graphic with mockup presentation that a client can approve instantly and send to print.",
        solution: "Built vector artwork with limited print-friendly palette, presented on apparel mockups plus flat poster view for detail approval.",
        resultsVal: "Print-Ready",
        resultsLabel: "Screen-Print Compatible",
        metrics: [
            "Vector source, print-compatible colors",
            "Mockup + flat views for fast client approval",
            "Live on Behance: <a href='https://www.behance.net/gallery/249038405/T-Shirt-Design' target='_blank' rel='noopener'>View case study ↗</a>"
        ],
        tools: ["Adobe Illustrator", "Photoshop Mockup", "Print Prep"]
    }
};

function openLightbox(title) {
    const data = caseStudies[title];
    if (!data) return;
    
    // Render dynamic HTML structure inside modal
    lightboxBody.innerHTML = `
        <div class="lightbox-media">
            <img src="${data.image}" alt="${title}" loading="lazy" decoding="async">
        </div>
        <div class="lightbox-info">
            <div class="lightbox-meta">
                ${data.tags.map(tag => `<span class="lightbox-tag badge badge-primary">${tag}</span>`).join('')}
            </div>
            <h3 class="lightbox-title">${title}</h3>
            <div class="lightbox-description">
                <h4>Challenge</h4>
                <p>${data.challenge}</p>
                <h4>Solution</h4>
                <p>${data.solution}</p>
            </div>
            <div class="lightbox-details">
                <div class="lightbox-detail">
                    <h4>Result</h4>
                    <p>${data.resultsVal}</p>
                </div>
            </div>
            <div class="lightbox-links">
                ${data.metrics.filter(m => m.includes('href')).map(m => `<a href="${m.match(/href="([^"]+)"/)[1]}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${m.match(/>([^<]+)</)[1]}</a>`).join('')}
                <button type="button" class="btn btn-primary" id="lightbox-inquire-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    Inquire About Similar Project
                </button>
            </div>
        </div>
    `;
    
    // Show modal
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus close button for keyboard accessibility
    lightboxClose.focus();
    
    // Add listener to lightbox Inquiry CTA button
    const inquireBtn = document.getElementById('lightbox-inquire-btn');
    if (inquireBtn) {
        inquireBtn.addEventListener('click', () => {
            closeLightbox();
            
            // Pre-fill service form
            const serviceSelect = document.getElementById('service');
            const messageTextarea = document.getElementById('message');
            
            if (serviceSelect) {
                // Smart match based on project type
                if (title.includes('Logo') || title.includes('Brand')) serviceSelect.value = 'brand-identity';
                else if (title.includes('Print') || title.includes('T-Shirt')) serviceSelect.value = 'print-design';
                else serviceSelect.value = 'consultation';
                
                serviceSelect.dispatchEvent(new Event('change'));
                serviceSelect.style.borderColor = '';
            }
            
            if (messageTextarea) {
                messageTextarea.value = `Hi Maruf,\n\nI just reviewed your case study for "${title}" inside your portfolio, and I am extremely interested in launching a similar project with you!\n\nPlease let me know your availability for a brief strategic consultation.`;
                messageTextarea.style.borderColor = '';
            }
            
            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const offsetTop = contactSection.offsetTop - 90;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                showNotification(`Inquiry details for "${title}" have been pre-filled below!`, 'success');
            }
        });
    }
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    // Empty body content after closing transitions are complete
    setTimeout(() => {
        if (!lightbox.classList.contains('open')) {
            lightboxBody.innerHTML = '';
        }
    }, 400);
}

// Bind click events on portfolio cards (lightbox trigger buttons)
document.querySelectorAll('.lightbox-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const projectKey = btn.getAttribute('data-project');
        const projectMap = {
            'bangla-poster': 'Bangladesh Premium Typography Poster',
            'squid-cove': 'Squid Cove Pottery Logo Design',
            'tshirt-design': 'Custom T-Shirt Design'
        };
        if (projectMap[projectKey]) {
            openLightbox(projectMap[projectKey]);
        }
    });
});

// Close triggers
lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);

// Keyboard Escape Key close support
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
    }
});

// Console message for developers
console.log(`
🚀 Welcome to Md Maruf Hossen's Portfolio!
🎨 Professional Graphic Designer | Brand Identity | Logo Design | Print Design | UI/UX
📧 Contact: maruf.112005@gmail.com
🌐 Website: https://mdmarufhossen71.vercel.app
💼 Available for freelance projects!

Built with ❤️ using modern web technologies.
`);