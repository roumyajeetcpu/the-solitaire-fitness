document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            if (nav.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (nav) nav.classList.remove('open');
            if (hamburger) {
                const icon = hamburger.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in').forEach(el => {
        observer.observe(el);
    });

    // Carousel Logic
    const carousel = document.querySelector('.classes-grid-visual');
    const leftBtn = document.querySelector('.arrow-btn.left');
    const rightBtn = document.querySelector('.arrow-btn.right');
    const scrollAmount = 340; // card width (320) + gap (20)

    if (leftBtn && rightBtn && carousel) {
        leftBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        rightBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Swipe Functionality
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            if (touchStartX - touchEndX > 50) {
                // Swipe Left -> Next
                carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
            if (touchEndX - touchStartX > 50) {
                // Swipe Right -> Prev
                carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        }

        // Dots Logic
        const dots = document.querySelectorAll('.dot');
        if (dots.length > 0) {
            // 1. Click to scroll
            dots.forEach((dot, index) => {
                dot.classList.add('cursor-pointer'); // Ensure they look clickable
                dot.style.cursor = 'pointer';

                dot.addEventListener('click', () => {
                    const totalScroll = carousel.scrollWidth - carousel.clientWidth;
                    let scrollPos = 0;

                    if (index === 0) scrollPos = 0;
                    else if (index === 1) scrollPos = totalScroll / 2;
                    else if (index === 2) scrollPos = totalScroll;

                    carousel.scrollTo({ left: scrollPos, behavior: 'smooth' });
                });
            });

            // 2. Update active dot on scroll
            carousel.addEventListener('scroll', () => {
                const totalScroll = carousel.scrollWidth - carousel.clientWidth;
                if (totalScroll <= 0) return;

                const scrollPercent = carousel.scrollLeft / totalScroll;

                // Clear all active classes
                dots.forEach(d => d.classList.remove('active'));

                // Assign active based on scroll %
                if (scrollPercent < 0.33) {
                    if (dots[0]) dots[0].classList.add('active');
                } else if (scrollPercent < 0.66) {
                    if (dots[1]) dots[1].classList.add('active');
                } else {
                    if (dots[2]) dots[2].classList.add('active');
                }
            });
        }
    }

    // Modal Elements
    const modalTrial = document.getElementById('modal-trial');
    const modalSchedule = document.getElementById('modal-schedule');
    const modalMembership = document.getElementById('modal-membership');
    const closeButtons = document.querySelectorAll('.close-modal');

    // Helper to open modal
    window.openModal = function (modal) {
        if (modal) {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }
    }

    // Helper to close modal
    window.closeModal = function (modal) {
        if (modal) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    // Close on X click
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal'));
        });
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // Button Event Listeners - Specific IDs for reliability
    const buttons = {
        'btn-hero-trial': modalTrial,
        'btn-pt-session': modalTrial,
        'btn-crossfit-explore': modalTrial,
        'btn-try-free-class': modalTrial,
        'nav-try-us': modalTrial,
        'btn-view-schedule': modalSchedule,
        'btn-view-membership': modalMembership
    };

    // Attach listeners
    for (const [id, modal] of Object.entries(buttons)) {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal(modal);
            });
        }
    }

    // Link Scroll Logic (Footer 'About Us' etc)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#') return;
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetelement = document.getElementById(targetId);
            if (targetelement) {
                targetelement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- FORM SUBMISSION LOGIC (AJAX) ---

    // 1. Toast Notification System
    function showToast(message, type = 'success') {
        // Remove existing toast if any
        const existingToast = document.querySelector('.toast-container');
        if (existingToast) existingToast.remove();

        const container = document.createElement('div');
        container.className = 'toast-container';

        const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';

        container.innerHTML = `
            <div class="toast ${type}">
                <i class="fas ${icon}"></i>
                <p>${message}</p>
            </div>
        `;

        document.body.appendChild(container);

        // Animate in
        setTimeout(() => {
            container.querySelector('.toast').classList.add('show');
        }, 100);

        // Auto remove
        setTimeout(() => {
            const toast = container.querySelector('.toast');
            if (toast) {
                toast.classList.remove('show');
                setTimeout(() => container.remove(), 400); // Wait for transition
            }
        }, 4000);
    }

    // 2. Loading Overlay
    function toggleLoading(show) {
        let overlay = document.querySelector('.loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'loading-overlay';
            overlay.innerHTML = '<div class="spinner"></div>';
            document.body.appendChild(overlay);
        }

        if (show) {
            overlay.classList.add('visible');
        } else {
            overlay.classList.remove('visible');
        }
    }

    // 3. Handle Form Submit
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault(); // Stop default reload

            // Basic validation
            const inputs = form.querySelectorAll('input[required], select[required]');
            let valid = true;
            inputs.forEach(input => {
                if (!input.value.trim()) valid = false;
            });

            if (!valid) {
                showToast('Please fill in all required fields.', 'error');
                return;
            }

            // Indian Phone Validation (10 digits, starting with 6-9)
            const phoneInput = form.querySelector('input[type="tel"]');
            if (phoneInput) {
                const phoneRegex = /^[6-9]\d{9}$/;
                if (!phoneRegex.test(phoneInput.value.replace(/\D/g, ''))) {
                    showToast('Please enter a valid 10-digit Indian Mobile Number.', 'error');
                    return;
                }
            }

            // Simulate Network Request
            toggleLoading(true);

            // GATHER DATA
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());

            // -----------------------------------------------------
            // REAL INTEGRATION INSTRUCTIONS:
            // To make this send real emails, replace the setTimeout block below
            // with the following fetch code:
            /*
            fetch("https://formsubmit.co/ajax/your@email.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                toggleLoading(false);
                showToast('Success! We will contact you shortly.', 'success');
                form.reset();
                // Close modal if form is inside one
                const modal = form.closest('.modal');
                if (modal) closeModal(modal);
            })
            .catch(error => {
                toggleLoading(false);
                showToast('Something went wrong. Please try again.', 'error');
            });
            */
            // -----------------------------------------------------

            // SIMULATED SUCCESS for Demo
            setTimeout(() => {
                console.log('Form Submitted with Data:', data);
                toggleLoading(false);
                showToast('Success! We will contact you shortly.', 'success');
                form.reset();

                // Close modal if form is inside one
                const modal = form.closest('.modal');
                if (modal) closeModal(modal);

            }, 1500); // 1.5s fake delay
        });
    });

});
