// Smooth scrolling for navigation links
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

// Form submission
document.querySelector('.contact-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.');
    this.reset();
});

// CTA Button click
document.querySelector('.cta-button')?.addEventListener('click', function () {
    alert('Gratis scan gestart! Controleer je e-mail voor verdere stappen.');
});

// Pricing button clicks
document.querySelectorAll('.pricing-button').forEach(button => {
    button.addEventListener('click', function () {
        if (this.textContent.trim() === 'Contact') {
            alert('Stuur ons een bericht via het contact formulier!');
        } else {
            alert('Dit abonnement is succesvol geselecteerd. Controleer je e-mail voor volgende stappen.');
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .feature-item, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Active navigation link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.opacity = '1';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.fontWeight = 'bold';
            link.style.borderBottom = '2px solid white';
            link.style.paddingBottom = '5px';
        } else {
            link.style.fontWeight = 'normal';
            link.style.borderBottom = 'none';
            link.style.paddingBottom = '0';
        }
    });
});