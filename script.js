// ===== قائمة الجوال (Mobile Menu Toggle) =====
const menuToggle = document.getElementById('mobile-menu');
const nav = document.querySelector('nav');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        // تغيير شكل الأيقونة عند الفتح/الإغلاق
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// ===== إغلاق القائمة عند الضغط على رابط =====
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        const icon = menuToggle?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// ===== تأثير سموث عند الضغط على Browse Books =====
const browseBtn = document.querySelector('.btn-primary');
if (browseBtn) {
    browseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const categoriesSection = document.querySelector('#categories');
        if (categoriesSection) {
            categoriesSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===== معالجة نموذج الاتصال =====
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = contactForm.querySelector('input[placeholder="Your Name"]');
        const emailInput = contactForm.querySelector('input[placeholder="Your Email"]');
        const messageInput = contactForm.querySelector('textarea');
        
        if (nameInput.value.trim() === '') {
            alert('Please enter your name');
            nameInput.focus();
            return;
        }
        
        if (emailInput.value.trim() === '') {
            alert('Please enter your email');
            emailInput.focus();
            return;
        }
        
        if (messageInput.value.trim() === '') {
            alert('Please enter your message');
            messageInput.focus();
            return;
        }
        
        // رسالة نجاح
        alert(`✨ Thank you ${nameInput.value.trim()}! Your message has been sent successfully. We will contact you soon.`);
        
        // مسح الحقول
        contactForm.reset();
    });
}

// ===== إضافة تأثير ظهور للبطاقات عند التمرير =====
const cards = document.querySelectorAll('.item1');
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

cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// ===== تحديث سنة حقوق النشر تلقائياً =====
const footerParagraph = document.querySelector('#footer p');
if (footerParagraph) {
    const currentYear = new Date().getFullYear();
    footerParagraph.innerHTML = `&copy; ${currentYear} | All rights reserved`;
}

// ===== رسالة ترحيب في Console (للمطورين) =====
console.log('📚 Welcome to The World of Books! Read, Learn, and Grow.');