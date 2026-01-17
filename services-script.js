// AOS Animation Initialize
AOS.init({ duration: 1000, once: true });

// Sticky Header Logic
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    header.classList.toggle('sticky', window.scrollY > 50);
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');
menuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// Custom Cursor Movement
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Stats Counter Animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const updateCount = () => {
        const count = +counter.innerText;
        const inc = target / 100;
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});