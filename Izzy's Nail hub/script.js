document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Booking Form Handling
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page refresh
        
        // In a real app, you would send data to backend here.
        // For now, we simulate success:
        
        bookingForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Scroll to the message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // 3. Scroll Fade-In Animation
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of item is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });
});