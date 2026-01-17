/**
         * TRACKING FUNCTIONALITY
         * Handles the search and display logic
         */
        function startTracking() {
            const input = document.getElementById('trackingID');
            const val = input.value.trim();

            if (val === "") {
                alert("Please enter a valid Reference ID");
                return;
            }

            // Showing the result area
            const resultArea = document.getElementById('trackingResult');
            document.getElementById('displayID').innerText = val.toUpperCase();

            resultArea.style.display = 'block';

            // Auto-scroll logic
            window.scrollTo({
                top: resultArea.offsetTop - 100,
                behavior: 'smooth'
            });

            console.log("Tracking started for ID: " + val);
        }

        // Additional JS Functions for expandability
        window.onload = function () {
            console.log("Sukkur Smart City Portal Loaded Successfully.");
        }

        // ==========================================
        // HEADER & MOBILE MENU LOGIC
        // ==========================================

        // 1. Sticky Header (Scroll hone par background change hoga)
        window.addEventListener('scroll', function () {
            const header = document.querySelector('header');
            header.classList.toggle('sticky', window.scrollY > 0);
        });

        // 2. Mobile Hamburger Menu Toggle
        const menuToggle = document.getElementById('mobile-menu');
        const navList = document.getElementById('nav-list');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                navList.classList.toggle('active');

                // Bars icon ko "X" mein badalne ke liye
                const icon = menuToggle.querySelector('i');
                if (navList.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }

        // 3. Link click hone par menu band ho jaye (Mobile ke liye)
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('active')) {
                    navList.classList.remove('active');
                    // Icon wapis bars kar dein
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });

        // 1. Smooth Scroll for Footer & Nav links
        // (Ye code footer mein mojood "Quick Links" ko smooth banata hai)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });