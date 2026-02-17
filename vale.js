window.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const mainContent = document.getElementById('main-content');

    // 9000ms = 9 segundos (Animación tulipán + tiempo para leer)
    setTimeout(() => {
        // Desvanecimiento suave de la pantalla de carga
        loader.style.transition = 'opacity 1.5s ease';
        loader.style.opacity = '0';

        setTimeout(() => {
            loader.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.style.animation = 'fadeInUp 1.5s forwards';
        }, 1500);

    }, 9000); 
});

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.5 });

    items.forEach(item => observer.observe(item));
});