document.addEventListener('DOMContentLoaded', () => {

    /* ===============================
       1. STICKY HEADER + MOBILE MENU
    =============================== */
    const header = document.querySelector('#header');
    const mobileMenu = document.querySelector('#mobile-menu');
    const navList = document.querySelector('#nav-list');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    mobileMenu?.addEventListener('click', () => {
        navList.classList.toggle('active');

        const icon = mobileMenu.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });


    /* ===============================
       2. COUNTER ANIMATION (ON VIEW)
    =============================== */
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.dataset.target;
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    const statsBar = document.querySelector('.stats-counter-bar');
    if (statsBar) {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                runCounters();
                observer.disconnect();
            }
        }, { threshold: 0.5 });

        observer.observe(statsBar);
    }


    /* ===============================
       3. DEPARTMENT SEARCH
    =============================== */
    const searchInput = document.getElementById('deptSearch');
    const deptItems = document.querySelectorAll('.dept-item');

    searchInput?.addEventListener('input', e => {
        const query = e.target.value.toLowerCase();

        deptItems.forEach(item => {
            const title = item.querySelector('h3').innerText.toLowerCase();
            const desc = item.querySelector('p').innerText.toLowerCase();

            if (title.includes(query) || desc.includes(query)) {
                item.style.display = 'block';
                item.classList.add('animate__animated', 'animate__fadeIn');
            } else {
                item.style.display = 'none';
            }
        });
    });


    /* ===============================
       4. CATEGORY FILTER
    =============================== */
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            deptItems.forEach(item => {
                const category = item.dataset.category;

                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate__animated', 'animate__zoomIn');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });


//     /* ===============================
//        5. FOOTER INTERACTIONS
//     =============================== */
//     const contactItems = document.querySelectorAll('.footer-contact-item');

//     contactItems.forEach(item => {
//         const icon = item.querySelector('i');
//         item.addEventListener('mouseenter', () => {
//             icon.style.transform = 'scale(1.2)';
//             icon.style.transition = '0.3s';
//         });
//         item.addEventListener('mouseleave', () => {
//             icon.style.transform = 'scale(1)';
//         });
//     });

// });
