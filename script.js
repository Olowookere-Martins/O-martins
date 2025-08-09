document.addEventListener('DOMContentLoaded', function() {
    // Remove loader
    const loader = document.querySelector('.loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }, 1000);

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Animate skill bars on scroll
    const animateSkills = () => {
        const skills = document.querySelectorAll('.skill-progress');
        skills.forEach(skill => {
            const skillPosition = skill.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (skillPosition < screenPosition) {
                skill.style.width = skill.parentElement.previousElementSibling.lastElementChild.textContent;
            }
        });
    };

    window.addEventListener('load', animateSkills);
    window.addEventListener('scroll', animateSkills);

    // Update copyright year
    document.getElementById('year').textContent = new Date().getFullYear();
});