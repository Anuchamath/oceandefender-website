document.addEventListener('DOMContentLoaded', () => {
    const setupPreloader = () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    preloader.classList.add('hidden');
                }, 500);
            });
        }
    };

    const setupHeader = () => {
        const header = document.querySelector('header');
        if (header) {
            window.addEventListener('scroll', () => {
                header.classList.toggle('scrolled', window.scrollY > 50);
            });
        }
    };

    const setupScrollTopButton = () => {
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        if (scrollTopBtn) {
            window.addEventListener('scroll', () => {
                const shouldBeVisible = window.scrollY > 100;
                scrollTopBtn.style.display = shouldBeVisible ? 'block' : 'none';
            });
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    };

    const setupContactForm = () => {
        const contactForm = document.querySelector('#contact form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Message sent successfully!');
                contactForm.reset();
            });
        }
    };

    const setupTestimonialSlider = () => {
        const testimonialSlider = document.querySelector('.testimonial-slider');
        if (testimonialSlider) {
            const sliderWrapper = testimonialSlider.querySelector('.testimonial-wrapper');
            const slides = Array.from(sliderWrapper.children);
            if (slides.length === 0) return;

            const slideCount = slides.length;
            let currentIndex = 0;

            slides.forEach(slide => {
                const clone = slide.cloneNode(true);
                sliderWrapper.appendChild(clone);
            });

            const updateSliderDimensions = () => {
                const slideWidth = testimonialSlider.offsetWidth;
                const allSlides = sliderWrapper.querySelectorAll('.testimonial-slide');
                allSlides.forEach(s => (s.style.width = `${slideWidth}px`));
                sliderWrapper.style.width = `${slideWidth * allSlides.length}px`;
                sliderWrapper.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
            };

            const nextSlide = () => {
                currentIndex++;
                sliderWrapper.style.transition = 'transform 0.5s ease-in-out';
                sliderWrapper.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
            };

            sliderWrapper.addEventListener('transitionend', () => {
                if (currentIndex >= slideCount) {
                    currentIndex = 0;
                    sliderWrapper.style.transition = 'none';
                    sliderWrapper.style.transform = 'translateX(0px)';
                }
            });

            updateSliderDimensions();
            setInterval(nextSlide, 5000);
            window.addEventListener('resize', updateSliderDimensions);
        }
    };

    const setupEventModal = () => {
        const eventModal = document.getElementById('eventModal');
        if (eventModal) {
            const closeButton = eventModal.querySelector('.close-button');
            const modalTitle = eventModal.querySelector('#modal-event-title');
            const modalDate = eventModal.querySelector('#modal-event-date');
            const modalDesc = eventModal.querySelector('#modal-event-description');

            document.querySelectorAll('.open-modal').forEach(button => {
                button.addEventListener('click', function (e) {
                    e.preventDefault();
                    modalTitle.textContent = this.dataset.eventTitle;
                    modalDate.textContent = this.dataset.eventDate;
                    modalDesc.textContent = this.dataset.eventDescription;
                    eventModal.style.display = 'flex';
                });
            });

            const closeModal = () => {
                eventModal.style.display = 'none';
            };

            closeButton?.addEventListener('click', closeModal);
            window.addEventListener('click', (event) => {
                if (event.target === eventModal) {
                    closeModal();
                }
            });
        }
    };

    const setupIntersectionObserver = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible', 'scale-up');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.hidden').forEach(element => {
            observer.observe(element);
        });
    };

    const setupEventSearch = () => {
        const eventSearch = document.getElementById('event-search');
        if (eventSearch) {
            const eventItems = document.querySelectorAll('.event-list .event-item');
            eventSearch.addEventListener('input', (e) => {
                const filter = e.target.value.trim().toUpperCase();
                eventItems.forEach(item => {
                    const title = item.querySelector('h3')?.textContent || '';
                    item.style.display = title.toUpperCase().includes(filter) ? '' : 'none';
                });
            });
        }
    };

    const setupNewsletterForm = () => {
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                if (emailInput.value) {
                    alert('Thank you for subscribing!');
                    emailInput.value = '';
                }
            });
        }
    };

    const setupFaq = () => {
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isActive = question.classList.toggle('active');
                answer.style.maxHeight = isActive ? `${answer.scrollHeight}px` : null;
            });
        });
    };

    setupPreloader();
    setupHeader();
    setupScrollTopButton();
    setupContactForm();
    setupTestimonialSlider();
    setupEventModal();
    setupIntersectionObserver();
    setupEventSearch();
    setupNewsletterForm();
    setupFaq();
});
