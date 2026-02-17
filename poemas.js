document.addEventListener('DOMContentLoaded', () => {
    // --- 1. CONFIGURACIÓN DE LA LLUVIA DE FOTOS ---
    const rainContainer = document.getElementById('rain-canvas');
    
    // Lista de nombres de archivos (ahora sin carpeta, ya que están afuera)
    const nombresArchivos = [
        'ternura.jpeg', 
        'perfecta.jpeg', 
        'recuerdo 9.jpeg',
        'kiss.jpeg'
    ];

    function createFallingPhoto() {
        if (!rainContainer) return;

        const photo = document.createElement('img');
        
        // Seleccionamos la imagen directamente por su nombre
        const nombreAleatorio = nombresArchivos[Math.floor(Math.random() * nombresArchivos.length)];
        photo.src = nombreAleatorio; 
        
        photo.classList.add('falling-photo');
        
        // Posición horizontal aleatoria
        photo.style.left = Math.random() * 100 + 'vw';
        
        // Velocidad de caída aleatoria
        photo.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        // Tamaño aleatorio
        const size = (Math.random() * 40 + 60) + 'px';
        photo.style.width = size;
        photo.style.height = size;

        // EFECTO EXTRA: Rotación aleatoria para que se vean mejor al caer
        const rotation = Math.random() * 360;
        photo.style.transform = `rotate(${rotation}deg)`;

        // Control de errores si la imagen no existe
        photo.onerror = function() {
            console.error("No se encontró la imagen: " + nombreAleatorio + ". Revisa que el nombre sea exacto.");
            this.remove();
        };

        rainContainer.appendChild(photo);

        // Limpiar el elemento después de que termine la animación
        setTimeout(() => {
            photo.remove();
        }, 7000);
    }

    // Iniciar lluvia de fotos
    setInterval(createFallingPhoto, 600);


    // --- 2. CONTROL DE MÚSICA ---
    const music = document.getElementById('background-music');
    const muteBtn = document.getElementById('mute-btn');

    if (music) {
        music.volume = 0.5;
        
        // Intentar reproducir automáticamente
        const playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("Autoplay bloqueado. Esperando interacción del usuario.");
                // Reproducir al primer clic en el documento si falla el inicio automático
                document.body.addEventListener('click', () => {
                    if (music.paused) music.play();
                }, { once: true });
            });
        }
    }

    // Configuración del botón Mute/Play
    if (muteBtn && music) {
        muteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita interferir con otros clics
            if (music.paused) {
                music.play();
                muteBtn.innerHTML = "🎵";
            } else {
                music.pause();
                muteBtn.innerHTML = "🔇";
            }
        });
    }
});

// --- 3. FUNCIÓN PARA PALABRAS DEL CORAZÓN ---
// Esta función se llama desde el HTML con el atributo onclick="createFloatingText(event)"
function createFloatingText(event) {
    const container = event.currentTarget;
    
    const frases = [
        "Te quiero mucho, Val🐧",
        "Tus ojos café son mi deleite",
        "Escucharte es un placer",
        "Lucho por ti",
        "aesthetic JAJAJA",
        "Me encantas",
        "Quiero caminar contigo",
        "Mi decisión es estar",
        "Tu risa es mi sonido preferido.",
        "Eres la coincidencia más linda de mi vida.",
        "Tu felicidad es mi mayor meta.",
        "Prometo cuidarte en cada órbita de nuestra vida.",
        "Te quiero hoy, mañana y en todas mis vidas.",
        "Simplemente tú.",
        "❤️"
    ];

    const word = document.createElement('div');
    word.className = 'floating-word';
    
    // Seleccionar frase aleatoria
    word.innerText = frases[Math.floor(Math.random() * frases.length)];

    // Posición inicial (centrada en el corazón)
    word.style.left = "50%";
    word.style.top = "0px";

    container.appendChild(word);

    // Eliminar después de la animación para no saturar la memoria
    setTimeout(() => {
        word.remove();
    }, 2500);
}