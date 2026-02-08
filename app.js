document.addEventListener('DOMContentLoaded', () => {
    
    /* --- 1. LÓGICA DEL CURSOR --- */
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', function(e) {
        const posX = e.clientX;
        const posY = e.clientY;

        // El punto sigue al mouse instantáneo
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // El borde tiene un pequeño delay para efecto fluido
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    /* --- 2. NAVEGACIÓN SEGURA --- */
    // Seleccionamos todos los botones que tengan data-target
    const botones = document.querySelectorAll('button[data-target]');
    
    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            irA(targetId);
        });
    });

    function irA(id) {
        // Ocultar todas
        document.querySelectorAll('.pantalla').forEach(p => {
            p.classList.remove('activa');
            setTimeout(() => { 
                if(!p.classList.contains('activa')) p.classList.add('oculto'); 
            }, 600); // Espera la transición CSS
        });

        // Mostrar destino
        const destino = document.getElementById(id);
        if(destino) {
            destino.classList.remove('oculto');
            // Timeout pequeño para que el navegador procese el cambio de display a flex
            setTimeout(() => {
                destino.classList.add('activa');
            }, 50);

            // Si es Aniversario, bajar volumen inicial
            if(id === 'aniversario') {
                const audio = document.getElementById('musica');
                if(audio) audio.volume = 0.8;
            }
        }
    }

    /* --- 3. IMÁGENES DE PLAYLIST --- */
    const triggers = document.querySelectorAll('.trigger');
    const imgAlbum = document.getElementById('img-album');

    triggers.forEach(trig => {
        trig.addEventListener('mouseenter', () => {
            const imgName = trig.getAttribute('data-img');
            // Intentamos cargar jpg, si tus archivos son png cambia abajo
            if(imgAlbum) imgAlbum.src = `imagenes/${imgName}.jpg`;
        });
    });

    /* --- 4. LÓGICA DE MONET Y ANILLO --- */
    const audio = document.getElementById('musica');
    const letraDisplay = document.getElementById('letra-actual');
    const zonaAnillo = document.getElementById('zona-anillo');

    // AJUSTAR SEGUNDOS REALES AQUÍ
    const letras = [
        { t: 0, text: "Dale play..." },
        { t: 14, text: "Tú me pintas de colores..." },
        { t: 22, text: "Sabiendo que todo era gris..." },
        // ...
        { t: 65, text: "Igual y te regalo mi apellido..." },
        { t: 70, text: "En la forma de un anillo de papel...", special: true }
    ];

    if(audio) {
        audio.addEventListener('timeupdate', () => {
            const time = audio.currentTime;
            
            letras.forEach(l => {
                if(time >= l.t && time < l.t + 6) {
                    if(letraDisplay) {
                        letraDisplay.innerText = l.text;
                        letraDisplay.style.opacity = 1;
                    }
                    if(l.special && zonaAnillo) {
                        zonaAnillo.classList.remove('oculto');
                    }
                }
            });
        });
    }
});