/**
 * Sukkur CMS - Main JavaScript File
 * Organized for readability and performance
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. STICKY HEADER ---
    // Scroll karne par header ka background change karne ke liye
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('sticky', window.scrollY > 0);
        }
    });

    // --- 2. STATISTICS COUNTER ---
    // Numbers ko 0 se target value tak animate karne ke liye
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/[^0-9]/g, ''); // Sirf digits lo
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    // Final value ke saath symbol lagana (+ ya %)
                    counter.innerText = target + (target === 96 ? "%" : "+");
                }
            };
            updateCount();
        });
    };

    // Intersection Observer: Jab user stats section tak scroll kare tabhi animation chale
    const statsSection = document.querySelector('.stats-bar');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startCounters();
                observer.disconnect(); // Ek baar chalne ke baad band kar do
            }
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }

    // --- 3. FORM SUBMISSION ---
    // Complaint form submit hone par tracking ID generate karna
    const complaintForm = document.getElementById('cmsForm');

    if (complaintForm) {
        complaintForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Random Tracking ID generation
            const trackingID = "SUK-" + Math.floor(Math.random() * 900000 + 100000);

            alert(`Sain, aapki shikayat submit ho gayi hai!\nTracking ID: ${trackingID}`);

            this.reset(); // Form clear kar do
        });
    }

    // --- 4. MOBILE MENU NAVIGATION ---
    // Mobile view mein menu open/close aur icons change karne ke liye
    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');

            // Icon change: Bars se 'X' (Times) ban jaye
            const icon = menuToggle.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Link click hone par menu band kar do (Mobile users ke liye)
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    // --- 5. SMOOTH SCROLLING ---
    // Internal links (#) par click karne par aram se scroll karna
    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});