   const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('overlay');
        const body = document.body;

        function toggleMenu() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (mobileMenu.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        }

        hamburger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        // Close menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggleMenu();
            });
        });

        // Dropdown functionality in mobile menu
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const dropdownId = this.getAttribute('data-dropdown');
                const dropdownContent = document.getElementById(dropdownId);
                
                // Toggle active class
                this.classList.toggle('active');
                dropdownContent.classList.toggle('active');
                
                // Close other dropdowns
                dropdownToggles.forEach(otherToggle => {
                    if (otherToggle !== this) {
                        otherToggle.classList.remove('active');
                        const otherId = otherToggle.getAttribute('data-dropdown');
                        document.getElementById(otherId).classList.remove('active');
                    }
                });
            });
        });

        // Close menu on window resize if open
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });

        // Smooth scroll for anchor links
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

        // Add click animation to CTA button
        const ctaButton = document.querySelector('.cta-button');
        ctaButton.addEventListener('click', () => {
            ctaButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                ctaButton.style.transform = '';
            }, 150);
        });

        const cards = document.querySelectorAll('.card-container > div');
        const leftArrow = document.querySelector('.nav-arrow.left');
        const rightArrow = document.querySelector('.nav-arrow.right');
        
        const positions = ['card1', 'card2', 'card3', 'card4', 'card5', 'card6', 'card7'];
        let currentPositions = [0, 1, 2, 3, 4, 5, 6];

        function updateCarousel() {
            cards.forEach((card, index) => {
                const positionClass = positions[currentPositions[index]];
                card.className = positionClass;
            });
        }

        leftArrow.addEventListener('click', () => {
            currentPositions = currentPositions.map(pos => (pos + 1) % 7);
            updateCarousel();
        });

        rightArrow.addEventListener('click', () => {
            currentPositions = currentPositions.map(pos => (pos - 1 + 7) % 7);
            updateCarousel();
        });