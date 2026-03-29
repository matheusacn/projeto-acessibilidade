document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation using Intersection Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing after it becomes visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const fadeElements = document.querySelectorAll('.fade-in, .content-section, .text-block, .side-img, .legal-box, .grid-img');
    
    fadeElements.forEach(el => {
        // Add fade-in class if not already present
        if (!el.classList.contains('fade-in')) {
            el.classList.add('fade-in');
        }
        observer.observe(el);
    });

    // Form submission simulation
    const feedbackForm = document.querySelector('.feedback-form');
    const feedbackBtn = document.querySelector('.btn-primary');
    
    if (feedbackBtn) {
        feedbackBtn.addEventListener('click', (e) => {
            const input = document.getElementById('percepcao-input');
            if (input.value.trim() === '') {
                alert('Por favor, compartilhe sua percepção antes de enviar.');
                input.focus();
                return;
            }
            
            // Simulation
            feedbackBtn.textContent = 'Enviando...';
            feedbackBtn.disabled = true;
            
            setTimeout(() => {
                feedbackBtn.textContent = 'Obrigado pelo relato!';
                feedbackBtn.style.backgroundColor = '#28a745';
                input.value = '';
                
                setTimeout(() => {
                    feedbackBtn.textContent = 'Enviar Percepção';
                    feedbackBtn.disabled = false;
                    feedbackBtn.style.backgroundColor = '';
                }, 3000);
            }, 1000);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Focus target for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });
});
