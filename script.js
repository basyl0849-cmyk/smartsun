// ==================== DOM Elements ====================
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const monthlyBill = document.getElementById('monthlyBill');
const calculatorResults = document.getElementById('calculatorResults');

// ==================== Mobile Menu Toggle ====================
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== Header Scroll Effect ====================
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ==================== Theme Toggle (Dark Mode) ====================
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    
    const isDarkMode = document.documentElement.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// ==================== Back to Top Button ====================
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Animated Counters ====================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counters when visible
function observeCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    counters.forEach(counter => observer.observe(counter));
}

// ==================== Scroll Animations ====================
function observeScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .project-card, .about-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animate', 'visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

// Add scroll-animate class to relevant elements on page load
document.addEventListener('DOMContentLoaded', () => {
    observeCounters();
    observeScrollAnimations();
});

// ==================== Solar Calculator ====================
monthlyBill.addEventListener('input', calculateSolar);

function calculateSolar() {
    const bill = parseFloat(monthlyBill.value);
    
    if (bill <= 0 || isNaN(bill)) {
        calculatorResults.style.display = 'none';
        return;
    }

    // Calculate based on average Egyptian electricity rate (~0.6 EGP per kWh)
    const electricityRate = 0.6;
    const monthlyConsumption = bill / electricityRate; // kWh per month
    
    // Solar system size calculation (assuming 1 kW can produce ~4.5 kWh per day)
    // Factor: 1 kW = 30 kWh per month (5-6 hours daily average in Egypt)
    const systemSize = Math.ceil((monthlyConsumption / 30) * 10) / 10; // in kW
    
    // Annual savings (assuming system cost ~8000 EGP per kW, lifespan ~25 years)
    const annualSavings = bill * 12;
    
    // ROI calculation (investment cost)
    const investmentCost = systemSize * 8000;
    const roi = Math.ceil((investmentCost / annualSavings) * 10) / 10; // in years
    
    // Monthly savings
    const monthlySavings = Math.round(bill);

    // Display results
    document.getElementById('systemSize').textContent = systemSize.toFixed(1);
    document.getElementById('annualSavings').textContent = Math.round(annualSavings).toLocaleString('ar-EG');
    document.getElementById('roi').textContent = roi.toFixed(1);
    document.getElementById('monthlySavings').textContent = monthlySavings.toLocaleString('ar-EG');

    calculatorResults.style.display = 'grid';
}

// ==================== Testimonials Slider ====================
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
            card.classList.add('active');
        }
    });
}

document.getElementById('nextBtn').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
});

document.getElementById('prevBtn').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials every 5 seconds
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
}, 5000);

// Show first testimonial on page load
showTestimonial(0);

// ==================== Project Gallery Filter ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter projects
        const filter = button.dataset.filter;
        projectCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.classList.add('visible');
                }, 10);
            } else {
                card.style.display = 'none';
                card.classList.remove('visible');
            }
        });
    });
});

// ==================== Form Validation ====================
const validationRules = {
    name: (value) => value.trim().length >= 2,
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    phone: (value) => /^(\+?20|0)?(10|11|12|14|15)\d{8}$/.test(value.replace(/\s/g, '')),
    subject: (value) => value.trim().length > 0,
    message: (value) => value.trim().length >= 10,
};

const errorMessages = {
    name: 'الاسم يجب أن يكون 2 أحرف على الأقل',
    email: 'البريد الإلكتروني غير صحيح',
    phone: 'رقم الهاتف غير صحيح',
    subject: 'يرجى اختيار الموضوع',
    message: 'الرسالة يجب أن تكون 10 أحرف على الأقل',
};

function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    const value = field.value;

    if (validationRules[fieldId] && !validationRules[fieldId](value)) {
        errorElement.textContent = errorMessages[fieldId];
        field.style.borderColor = '#FF6B6B';
        return false;
    } else {
        errorElement.textContent = '';
        field.style.borderColor = '';
        return true;
    }
}

// Real-time validation
['name', 'email', 'phone', 'subject', 'message'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
        field.addEventListener('blur', () => validateField(fieldId));
        field.addEventListener('input', () => {
            if (document.getElementById(fieldId + 'Error').textContent) {
                validateField(fieldId);
            }
        });
    }
});

// ==================== Form Submission ====================
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    const fields = ['name', 'email', 'phone', 'subject', 'message'];
    let isValid = true;

    fields.forEach(fieldId => {
        if (!validateField(fieldId)) {
            isValid = false;
        }
    });

    if (!isValid) {
        showFormMessage('يرجى تصحيح الأخطاء أعلاه', 'error');
        return;
    }

    // Prepare form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString(),
    };

    // Since this is static HTML, we'll simulate form submission
    // In production, this would send to a backend server
    console.log('Form Data:', formData);

    // Show success message
    showFormMessage('تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.', 'success');

    // Reset form
    contactForm.reset();
    fields.forEach(fieldId => {
        document.getElementById(fieldId + 'Error').textContent = '';
    });

    // Redirect to WhatsApp as backup
    setTimeout(() => {
        const whatsappMessage = `السلام عليكم، أنا ${formData.name}.\nالموضوع: ${formData.subject}\nالرسالة: ${formData.message}`;
        window.open(`https://wa.me/201125004696?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    }, 1000);
});

function showFormMessage(message, type) {
    const messageElement = document.getElementById('formMessage');
    messageElement.textContent = message;
    messageElement.className = `form-message ${type}`;

    setTimeout(() => {
        messageElement.textContent = '';
        messageElement.className = 'form-message';
    }, 5000);
}

// ==================== Smooth Scroll for Anchor Links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Page Load Animation ====================
window.addEventListener('load', () => {
    // Stagger animations for hero elements
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-description, .hero-buttons');
    heroElements.forEach((el, index) => {
        el.style.animation = `slideUp 0.8s ease-out ${index * 0.1}s both`;
    });
});

// ==================== Prevent Double Submit ====================
let formSubmitting = false;

contactForm.addEventListener('submit', (e) => {
    if (formSubmitting) {
        e.preventDefault();
        return;
    }
    formSubmitting = true;
    
    setTimeout(() => {
        formSubmitting = false;
    }, 3000);
});

// ==================== Network Status Indicator ====================
window.addEventListener('online', () => {
    console.log('Connected to the internet');
});

window.addEventListener('offline', () => {
    console.log('Lost internet connection');
});

// ==================== Performance Optimization ====================
// Lazy load images if needed
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.dataset.src) {
                entry.target.src = entry.target.dataset.src;
                imageObserver.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Accessibility Enhancements ====================
// Add keyboard navigation for buttons
document.querySelectorAll('button, a').forEach(element => {
    element.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            element.click();
        }
    });
});

// ==================== Print Friendly ====================
window.addEventListener('beforeprint', () => {
    console.log('Preparing page for printing');
});

// ==================== Error Handling ====================
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// ==================== Initialize on DOM Ready ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Smart Sun Website Loaded Successfully');
    
    // Log analytics (placeholder)
    if (window.location.hostname !== 'localhost') {
        // Add Google Analytics or other tracking here
    }
});

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Home key
    if (e.key === 'Home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // End key
    if (e.key === 'End') {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// ==================== Service Worker Registration (PWA) ====================
if ('serviceWorker' in navigator) {
    // Uncomment to enable PWA
    // navigator.serviceWorker.register('/sw.js').then(reg => {
    //     console.log('Service Worker registered');
    // });
}

// ==================== Social Media Share ====================
function shareOnSocial(platform) {
    const url = window.location.href;
    const title = 'Smart Sun - حلول الطاقة الشمسية الذكية';
    
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
        whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}

// ==================== Utility Functions ====================
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll event logic
}, 100));

// ==================== Local Storage Helpers ====================
const StorageHelper = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    get: (key) => {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch (e) {
            console.error('Storage error:', e);
            return null;
        }
    },
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Storage error:', e);
        }
    }
};

// ==================== End of Script ====================
console.log('All scripts loaded successfully');
