document.addEventListener('DOMContentLoaded', function() {
    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    const professions = ["Graphic Designer", "Photographer", "Web Designer", "UX Designer", "Creative Developer"];
    let currentProfession = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;
    
    function typeWriter() {
        const currentText = professions[currentProfession];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isEnd = true;
            isDeleting = true;
            setTimeout(typeWriter, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentProfession = (currentProfession + 1) % professions.length;
            setTimeout(typeWriter, 500);
        } else {
            const speed = isDeleting ? 100 : 150;
            setTimeout(typeWriter, isEnd ? speed * 2 : speed);
        }
    }
    
    setTimeout(typeWriter, 1000);
    
    // Portfolio Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
    
    // Testimonial Carousel
    const testimonialSlides = document.querySelector('.testimonial-slides');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    const testimonialSlideWidth = document.querySelector('.testimonial-slide').offsetWidth;
    let currentSlide = 0;
    
    testimonialPrev.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + testimonialSlides.children.length) % testimonialSlides.children.length;
        testimonialSlides.scrollTo({
            left: currentSlide * testimonialSlideWidth,
            behavior: 'smooth'
        });
    });
    
    testimonialNext.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % testimonialSlides.children.length;
        testimonialSlides.scrollTo({
            left: currentSlide * testimonialSlideWidth,
            behavior: 'smooth'
        });
    });
    
    // Auto-scroll testimonials
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialSlides.children.length;
        testimonialSlides.scrollTo({
            left: currentSlide * testimonialSlideWidth,
            behavior: 'smooth'
        });
    }, 5000);
    
    // Skill Bar Animation
    const skillItems = document.querySelectorAll('.skill-item');
    
    function animateSkillBars() {
        skillItems.forEach(item => {
            const percentElement = item.querySelector('.skill-percent');
            const barElement = item.querySelector('.skill-bar');
            const targetPercent = percentElement.getAttribute('data-target');
            
            let currentPercent = 0;
            const animationInterval = setInterval(() => {
                if (currentPercent >= targetPercent) {
                    clearInterval(animationInterval);
                } else {
                    currentPercent++;
                    percentElement.textContent = currentPercent + '%';
                    barElement.style.width = currentPercent + '%';
                }
            }, 20);
        });
    }
    
    // Intersection Observer for Skill Bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Here you would typically send the form data to a server
            // For demo purposes, we'll just show a success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Merci pour votre message! Je vous répondrai dès que possible.';
            
            contactForm.appendChild(successMessage);
            successMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize feather icons
    feather.replace();
});