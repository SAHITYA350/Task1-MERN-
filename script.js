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


          const track = document.getElementById('carouselTrack');
        const originalCards = Array.from(track.querySelectorAll('.product-card'));
        const totalOriginalCards = originalCards.length;
        
        // Clone cards for infinite loop (3 sets before, 3 sets after)
        const cloneSets = 3;
        let currentIndex = 0;
        let actualIndex = 0;

        function setupInfiniteCarousel() {
            // Clone cards before
            for (let set = 0; set < cloneSets; set++) {
                for (let i = totalOriginalCards - 1; i >= 0; i--) {
                    const clone = originalCards[i].cloneNode(true);
                    clone.classList.add('clone');
                    track.insertBefore(clone, track.firstChild);
                }
            }
            
            // Clone cards after
            for (let set = 0; set < cloneSets; set++) {
                for (let i = 0; i < totalOriginalCards; i++) {
                    const clone = originalCards[i].cloneNode(true);
                    clone.classList.add('clone');
                    track.appendChild(clone);
                }
            }
            
            // Set starting position to first original card
            currentIndex = totalOriginalCards * cloneSets;
            actualIndex = 0;
        }

        function getCardWidth() {
            const card = track.querySelector('.product-card');
            return card.offsetWidth + 20; // card width + gap
        }

        function getContainerCenter() {
            return track.parentElement.offsetWidth / 2;
        }

        function updateCarousel(animate = true) {
            const cardWidth = getCardWidth();
            const containerCenter = getContainerCenter();
            
            // Calculate position to center the current card
            const offset = containerCenter - (cardWidth / 2) - (currentIndex * cardWidth);
            
            if (animate) {
                track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            } else {
                track.style.transition = 'none';
            }
            
            track.style.transform = `translateX(${offset}px)`;

            // Update card states
            const allCards = track.querySelectorAll('.product-card');
            allCards.forEach((card, index) => {
                card.classList.remove('center');
                if (index === currentIndex) {
                    card.classList.add('center');
                }
            });
        }

        function moveCarousel(direction) {
            currentIndex += direction;
            actualIndex += direction;
            
            updateCarousel(true);
            
            // Check for infinite loop reset
            setTimeout(() => {
                const allCards = track.querySelectorAll('.product-card');
                
                // If we're at a clone at the end, jump to the real card at the beginning
                if (currentIndex >= totalOriginalCards * (cloneSets + 1)) {
                    currentIndex = totalOriginalCards * cloneSets;
                    actualIndex = 0;
                    updateCarousel(false);
                }
                // If we're at a clone at the beginning, jump to the real card at the end
                else if (currentIndex < totalOriginalCards * cloneSets) {
                    currentIndex = totalOriginalCards * (cloneSets + 1) - 1;
                    actualIndex = totalOriginalCards - 1;
                    updateCarousel(false);
                }
            }, 500);
        }

        // Initialize
        setupInfiniteCarousel();
        
        window.addEventListener('load', () => {
            updateCarousel(false);
        });

        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                updateCarousel(false);
            }, 100);
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') moveCarousel(-1);
            if (e.key === 'ArrowRight') moveCarousel(1);
        });

        // Initial setup
        updateCarousel(false);