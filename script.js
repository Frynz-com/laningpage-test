// =====================================================
// FRYNZ INVESTOR LANDING PAGE - JAVASCRIPT
// =====================================================

// Scroll to form function
function scrollToForm() {
    document.getElementById('investment-form').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Counter Animation für Stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
}

// Intersection Observer für Scroll-Animationen
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Counter Animation für Stats
            if (entry.target.classList.contains('hero-stats')) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    if (!stat.hasAttribute('data-animated')) {
                        animateCounter(stat);
                        stat.setAttribute('data-animated', 'true');
                    }
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Elemente für Animation vorbereiten
function prepareAnimations() {
    const animatedElements = document.querySelectorAll(`
        .trust-section,
        .how-section,
        .opportunity-section,
        .traction-section,
        .form-section
    `);
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
    
    // Hero Stats Animation
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        observer.observe(heroStats);
    }
}

// Navbar Scroll Effect
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Formular Handling
function setupFormHandling() {
    const form = document.getElementById('investorForm');
    const successMessage = document.getElementById('successMessage');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Formular Daten sammeln
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            investment: document.getElementById('investment').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString()
        };
        
        // Button während des Sendens deaktivieren
        const submitButton = form.querySelector('.btn-submit');
        submitButton.disabled = true;
        submitButton.innerHTML = '<span>Wird gesendet...</span>';
        
        try {
            // Hier würdest du normalerweise die Daten an deinen Server senden
            // Beispiel: await fetch('/api/investor-inquiry', { method: 'POST', body: JSON.stringify(formData) })
            
            // Simulation einer API-Anfrage
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Daten in Console ausgeben (für Development)
            console.log('Investor Inquiry:', formData);
            
            // Formular verstecken und Success Message anzeigen
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Optional: Daten an eine E-Mail-API oder Backend senden
            // sendToBackend(formData);
            
            // Google Analytics Event (falls du GA nutzt)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'investor_inquiry_submit', {
                    'investment_range': formData.investment
                });
            }
            
            // Facebook Pixel Event (falls du Meta Ads nutzt)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'Investor Inquiry',
                    value: formData.investment
                });
            }
            
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Es gab einen Fehler beim Absenden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt per E-Mail.');
            submitButton.disabled = false;
            submitButton.innerHTML = '<span>Gespräch vereinbaren</span><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        }
    });
}

// Smooth Scroll für alle internen Links
function setupSmoothScroll() {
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
}

// Feature Card Hover Effects
function setupFeatureCardEffects() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Parallax Effect für Background
function setupParallax() {
    const bgAnimation = document.querySelector('.bg-animation');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        bgAnimation.style.transform = `translateY(${rate}px)`;
    });
}

// Input Focus Effects
function setupInputEffects() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
}

// Utility: Send data to backend (zu implementieren)
async function sendToBackend(data) {
    // Hier implementierst du die Verbindung zu deinem Backend
    // Beispiel mit fetch:
    /*
    try {
        const response = await fetch('https://your-backend.com/api/investor-inquiry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error sending data to backend:', error);
        throw error;
    }
    */
    
    // Für jetzt: Daten in localStorage speichern (für Testing)
    const existingLeads = JSON.parse(localStorage.getItem('frynz_leads') || '[]');
    existingLeads.push(data);
    localStorage.setItem('frynz_leads', JSON.stringify(existingLeads));
    
    console.log('Lead saved to localStorage:', data);
}

// Easter Egg: Konami Code für Entwickler
function setupKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                console.log('🚀 FRYNZ Developer Mode Activated!');
                console.log('📊 Analytics Dashboard:', 'Coming Soon...');
                console.log('💰 Investment Data:', JSON.parse(localStorage.getItem('frynz_leads') || '[]'));
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

// Page Load Performance Tracking
function trackPagePerformance() {
    window.addEventListener('load', () => {
        if (typeof performance !== 'undefined') {
            const perfData = performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('⚡ Page Load Time:', pageLoadTime + 'ms');
            
            // Optional: An Analytics senden
            if (typeof gtag !== 'undefined') {
                gtag('event', 'timing_complete', {
                    'name': 'load',
                    'value': pageLoadTime
                });
            }
        }
    });
}

// Initialisierung beim Laden
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔮 FRYNZ Investor Platform Initialized');
    
    prepareAnimations();
    handleNavbarScroll();
    setupFormHandling();
    setupSmoothScroll();
    setupFeatureCardEffects();
    setupParallax();
    setupInputEffects();
    setupKonamiCode();
    trackPagePerformance();
    
    // Hero Stats Animation direkt starten
    const statNumbers = document.querySelectorAll('.stat-number');
    setTimeout(() => {
        statNumbers.forEach(stat => {
            animateCounter(stat);
        });
    }, 500);
});

// Service Worker für PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment wenn du einen Service Worker hinzufügen möchtest
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Export functions für Testing (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scrollToForm,
        animateCounter,
        formatNumber,
        sendToBackend
    };
}