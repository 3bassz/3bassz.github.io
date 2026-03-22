const themeToggleBtn = document.getElementById('theme-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const htmlElement = document.documentElement;
const mainContent = document.getElementById('main-content');

// ==========================================
// 0. محرك الأنيميشن السينمائي (Fade & Blur Engine)
// ==========================================
function triggerCinematicTransition(callback) {
    mainContent.classList.add('fade-out'); 
    setTimeout(() => {
        callback(); 
        setTimeout(() => {
            mainContent.classList.remove('fade-out');
        }, 50);
    }, 400); 
}

// ==========================================
// 1. Dark / Light Mode
// ==========================================
themeToggleBtn.addEventListener('click', () => {
    themeToggleBtn.classList.add('spin');
    setTimeout(() => themeToggleBtn.classList.remove('spin'), 500);

    triggerCinematicTransition(() => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
            themeToggleBtn.innerHTML = "<i class='bx bx-moon'></i>"; 
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.innerHTML = "<i class='bx bx-sun'></i>"; 
        }
    });
});

// ==========================================
// 2. نظام تغيير اللغة (Language Toggle Engine)
// ==========================================
const langToggleBtn = document.getElementById('lang-toggle');
const allLangElements = document.querySelectorAll('[data-en][data-ar]');

const textArrayEn = ["Crafting Digital Solutions.", "Empowering Minds.", "Designing The Future."];
const textArrayAr = ["نبتكر حلولاً رقمية.", "نلهم العقول.", "نصمم المستقبل."];
let currentTextArray = textArrayEn; 

langToggleBtn.addEventListener('click', () => {
    triggerCinematicTransition(() => {
        const currentLang = htmlElement.getAttribute('lang');

        if (currentLang === 'en') {
            htmlElement.setAttribute('lang', 'ar');
            htmlElement.setAttribute('dir', 'rtl'); 
            langToggleBtn.textContent = 'EN';
            currentTextArray = textArrayAr; 

            allLangElements.forEach(el => { el.innerHTML = el.getAttribute('data-ar'); });
        } else {
            htmlElement.setAttribute('lang', 'en');
            htmlElement.setAttribute('dir', 'ltr'); 
            langToggleBtn.textContent = 'عربي';
            currentTextArray = textArrayEn; 

            allLangElements.forEach(el => { el.innerHTML = el.getAttribute('data-en'); });
        }
        
        charIndex = 0;
        textArrayIndex = 0;
        document.getElementById("typewriter").textContent = "";
    });
});

// ==========================================
// 3. Mobile Menu
// ==========================================
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ==========================================
// 4. تأثير الكتابة التلقائية (Typewriter Effect)
// ==========================================
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;
const typedTextSpan = document.getElementById("typewriter");

function type() {
  if (charIndex < currentTextArray[textArrayIndex].length) {
    typedTextSpan.textContent += currentTextArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    typedTextSpan.textContent = currentTextArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    textArrayIndex++;
    if (textArrayIndex >= currentTextArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 1100);
  }
}

document.addEventListener("DOMContentLoaded", function() {
  themeToggleBtn.innerHTML = "<i class='bx bx-sun'></i>";
  if(currentTextArray.length) setTimeout(type, newTextDelay + 250);
});

// ==========================================
// 5. Portfolio Filtering System (نظام فلترة الأعمال)
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(button => button.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide-project');
            } else {
                item.classList.add('hide-project');
            }
        });
    });
});

// ==========================================
// 6. خلفية الجزيئات (Particles.js) - النسخة البارزة
// ==========================================
if(document.getElementById('particles-js')) {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#2563eb" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.6, "random": false },
            "size": { "value": 4, "random": true },
            "line_linked": { 
                "enable": true, 
                "distance": 150, 
                "color": "#3b82f6", 
                "opacity": 0.5,
                "width": 1.5 
            },
            "move": { "enable": true, "speed": 1.8, "direction": "none", "out_mode": "out" }
        },
        "interactivity": {
            "detect_on": "window",
            "events": {
                "onhover": { "enable": true, "mode": "grab" }, 
                "onclick": { "enable": true, "mode": "push" }, 
                "resize": true
            },
            "modes": {
                "grab": { "distance": 220, "line_linked": { "opacity": 0.9 } }, 
                "push": { "particles_nb": 5 }
            }
        },
        "retina_detect": true
    });
}

// ==========================================
// 7. تأثير الظهور التدريجي بالسكرول (Scroll Reveal)
// ==========================================
const observerOptions = {
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden-element');
hiddenElements.forEach((el) => observer.observe(el));