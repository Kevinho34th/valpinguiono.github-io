document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('background-music');
    const intro = document.getElementById('intro-overlay');
    const textElement = document.getElementById('typing-text');
    const mainContent = document.getElementById('main-content');
    const muteBtn = document.getElementById('mute-btn');
    const spaceContainer = document.getElementById('space-container');

    // --- REPRODUCCIÓN INMEDIATA ---
    music.volume = 0.4;
    music.play().catch(error => console.log("Permiso de audio pendiente..."));

    // --- GENERADOR DE ESTRELLAS (OCUPA TODO EL LARGO) ---
    function createStars() {
        // Obtenemos la altura total del contenido, no solo de la pantalla
        const fullHeight = Math.max(
            document.body.scrollHeight, 
            document.documentElement.scrollHeight,
            document.body.offsetHeight, 
            document.documentElement.offsetHeight
        );
        
        const count = 250; // Más estrellas para cubrir todo el largo
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star-background';
            const size = Math.random() * 3 + 'px';
            star.style.width = size;
            star.style.height = size;
            
            // Posicionamiento en todo el canvas de la página
            star.style.top = Math.random() * fullHeight + 'px';
            star.style.left = Math.random() * 100 + 'vw';
            
            star.style.animationDuration = (Math.random() * 3 + 2) + 's';
            star.style.animationDelay = Math.random() * 5 + 's';
            spaceContainer.appendChild(star);
        }
    }

    // --- GENERADOR DE ESTRELLAS FUGACES ---
    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        // Aparecen relativas al scroll actual para que siempre las vea
        const scrollY = window.scrollY;
        star.style.top = (Math.random() * window.innerHeight + scrollY - 100) + 'px';
        star.style.left = (Math.random() * 100 + 20) + 'vw';
        
        star.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        
        spaceContainer.appendChild(star);
        setTimeout(() => star.remove(), 3000);
    }

    // Inicializar universo
    createStars();
    setInterval(createShootingStar, 2500);

    // --- LÓGICA DE LA INTRO (TYPEWRITER) ---
    const text1 = "Aún nada está escrito...";
    const text2 = "Pero quiero ir escribiéndolo a tu lado.";
    let charIndex = 0;

    function type(text, callback) {
        if (charIndex < text.length) {
            textElement.innerHTML += text.charAt(charIndex);
            charIndex++;
            setTimeout(() => type(text, callback), 90);
        } else {
            setTimeout(callback, 1800);
        }
    }

    type(text1, () => {
        textElement.innerHTML = "";
        charIndex = 0;
        type(text2, () => {
            intro.style.opacity = "0";
            mainContent.style.opacity = "1";
            setTimeout(() => {
                intro.style.display = "none";
                // Recalcular estrellas por si el contenido se expandió
                createStars(); 
            }, 2000);
        });
    });

    // --- BOTÓN DE CONTROL ---
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (music.paused) {
            music.play();
            muteBtn.innerHTML = "🎵";
        } else {
            music.pause();
            muteBtn.innerHTML = "🔇";
        }
    });
});