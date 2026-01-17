// 1. Sticky Header & Mobile Menu
const header = document.querySelector('#header');
const mobileMenu = document.querySelector('#mobile-menu');
const navList = document.querySelector('#nav-list');

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 50);
});

mobileMenu.addEventListener('click', () => {
    navList.classList.toggle('active');
    mobileMenu.querySelector('i').classList.toggle('fa-bars');
    mobileMenu.querySelector('i').classList.toggle('fa-times');
});

// 2. Image Preview
function previewImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.getElementById('previewImg');
            img.src = e.target.result;
            img.style.display = 'block';
            document.getElementById('uploadText').style.display = 'none';
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// 3. Form Submission
document.getElementById('complaintForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = "SUK-" + Math.floor(10000 + Math.random() * 90000);
    document.getElementById('trackID').innerText = id;
    document.getElementById('successModal').style.display = 'flex';
});

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
    document.getElementById('complaintForm').reset();
    document.getElementById('previewImg').style.display = 'none';
    document.getElementById('uploadText').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 4. Counter Animation
const counters = document.querySelectorAll('.counter');
const runCounters = () => {
    counters.forEach(c => {
        const target = +c.getAttribute('data-target');
        const update = () => {
            const count = +c.innerText;
            const inc = target / 100;
            if (count < target) {
                c.innerText = Math.ceil(count + inc);
                setTimeout(update, 20);
            } else { c.innerText = target; }
        };
        update();
    });
};

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { runCounters(); observer.disconnect(); }
}, { threshold: 0.5 });
observer.observe(document.querySelector('.stats'));