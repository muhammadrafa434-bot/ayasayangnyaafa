document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const heartsBackground = document.getElementById('heartsBackground');

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Initialize
    updateSlides();
    createFloatingHearts();

    // Navigation Functions
    function showSlide(index) {
        // Ensure index is within bounds
        if (index < 0) index = 0;
        if (index >= totalSlides) index = totalSlides - 1;

        // Remove all active classes
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i < index) {
                slide.classList.add('prev');
            }
        });

        indicators.forEach(ind => ind.classList.remove('active'));

        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');

        currentSlide = index;
        updateNavigationButtons();
    }

    function updateSlides() {
        showSlide(currentSlide);
    }

    function updateNavigationButtons() {
        // Disable prev button on first slide
        if (currentSlide === 0) {
            prevBtn.disabled = true;
        } else {
            prevBtn.disabled = false;
        }

        // Disable next button on last slide
        if (currentSlide === totalSlides - 1) {
            nextBtn.disabled = true;
        } else {
            nextBtn.disabled = false;
        }
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            showSlide(currentSlide + 1);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            showSlide(currentSlide - 1);
        }
    }

    // Event Listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - go to next slide
                nextSlide();
            } else {
                // Swiped right - go to previous slide
                prevSlide();
            }
        }
    }

    // Floating Hearts Animation
    function createFloatingHearts() {
        const heartSymbols = ['💕', '💗', '💖', '💝', '❤️', '💘'];

        function addHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

            // Random position
            heart.style.left = Math.random() * 100 + 'vw';

            // Random animation duration
            const duration = Math.random() * 10 + 10; // 10-20 seconds
            heart.style.animationDuration = duration + 's';

            // Random delay
            const delay = Math.random() * 5;
            heart.style.animationDelay = delay + 's';

            // Random size
            const size = Math.random() * 15 + 15; // 15-30px
            heart.style.fontSize = size + 'px';

            heartsBackground.appendChild(heart);

            // Remove after animation completes
            setTimeout(() => {
                heart.remove();
            }, (duration + delay) * 1000);
        }

        // Create initial hearts
        for (let i = 0; i < 15; i++) {
            setTimeout(addHeart, i * 500);
        }

        // Keep adding hearts periodically
        setInterval(addHeart, 2000);
    }

    // Smooth scroll for message cards
    const messageCards = document.querySelectorAll('.message-card');
    messageCards.forEach(card => {
        card.style.scrollBehavior = 'smooth';
    });

    // Add entrance animation to current slide content
    slides.forEach(slide => {
        slide.addEventListener('transitionend', (e) => {
            if (e.propertyName === 'opacity' && slide.classList.contains('active')) {
                const content = slide.querySelector('.slide-content');
                content.style.animation = 'none';
                setTimeout(() => {
                    content.style.animation = 'fadeInUp 1s ease-out';
                }, 10);
            }
        });
    });

    // Background Music Control
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const mutedIcon = document.getElementById('mutedIcon');
    let isPlaying = false;

    // Function to play music
    function playMusic() {
        bgMusic.play().then(() => {
            isPlaying = true;
            musicToggle.classList.add('playing');
            musicIcon.style.display = 'block';
            mutedIcon.style.display = 'none';
        }).catch(error => {
            console.log('Autoplay prevented:', error);
            isPlaying = false;
        });
    }

    // Function to pause music
    function pauseMusic() {
        bgMusic.pause();
        isPlaying = false;
        musicToggle.classList.remove('playing');
        musicIcon.style.display = 'none';
        mutedIcon.style.display = 'block';
    }

    // Toggle music on button click
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });

    // Try to autoplay on first user interaction
    let hasInteracted = false;
    function tryAutoplay() {
        if (!hasInteracted) {
            hasInteracted = true;
            playMusic();
        }
    }

    // Listen for any user interaction to start music
    document.addEventListener('click', tryAutoplay, { once: true });
    document.addEventListener('touchstart', tryAutoplay, { once: true });
    document.addEventListener('keydown', tryAutoplay, { once: true });
});
