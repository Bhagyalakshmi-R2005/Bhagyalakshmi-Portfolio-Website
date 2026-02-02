// Simple fade-in effect on load
document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.animate-up');
    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(30px)";
    
    setTimeout(() => {
        heroText.style.transition = "1s ease-out";
        heroText.style.opacity = "1";
        heroText.style.transform = "translateY(0)";
    }, 200);
});

// Smooth Scroll for Nav Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});