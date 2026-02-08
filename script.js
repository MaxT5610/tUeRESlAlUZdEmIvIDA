// --- VARIABLES ---
const audioImperfect = document.getElementById('audio-imperfect');
const audioDuki = document.getElementById('audio-duki');
const audioGongoli = document.getElementById('audio-gongoli');
const audioMonet = document.getElementById('musica-monet');
const reproductorDinamico = document.getElementById('reproductor-dinamico');

// --- 1. INICIO ---
function iniciarExperiencia() {
    const bienvenida = document.getElementById('pantalla-bienvenida');
    bienvenida.style.opacity = '0';
    setTimeout(() => {
        bienvenida.style.display = 'none';
        if(audioImperfect) {
            audioImperfect.volume = 0.5;
            audioImperfect.play().catch(e => console.log("Click necesario"));
        }
        document.getElementById('inicio').classList.remove('oculto');
        document.getElementById('inicio').classList.add('activa');
    }, 800);
}

// --- 2. NAVEGACIÓN ---
function irA(id) {
    document.querySelectorAll('.pantalla').forEach(p => {
        p.classList.remove('activa');
        setTimeout(() => { if(!p.classList.contains('activa')) p.classList.add('oculto'); }, 800);
    });
    const destino = document.getElementById(id);
    if(destino) {
        destino.classList.remove('oculto');
        setTimeout(() => { destino.classList.add('activa'); }, 100);
    }
    gestionarAudio(id);
}

function gestionarAudio(seccion) {
    if (seccion === 'inicio') {
        pausarTodosMenos(audioImperfect);
        if(audioImperfect.paused) audioImperfect.play();
    } else if (seccion === 'cumple') {
        pausarTodosMenos(audioDuki);
        audioDuki.volume = 0.5;
        audioDuki.play();
    } else if (seccion === 'frases') {
        pausarTodosMenos(audioGongoli);
        audioGongoli.volume = 0.4;
        audioGongoli.play();
    } else if (seccion === 'refugio' || seccion === 'aniversario') {
        pausarTodosMenos(null);
    }
}

function pausarTodosMenos(audioExcepcion) {
    const todos = [audioImperfect, audioDuki, audioGongoli, audioMonet, reproductorDinamico];
    todos.forEach(a => {
        if(a && a !== audioExcepcion) {
            a.pause();
            if(a !== audioMonet) a.currentTime = 0;
        }
    });
}

// --- 3. REPRODUCTOR POEMA (SEGURIDAD) ---
function reproducirMuestra(nombreImagen, nombreAudio) {
    const imgPoema = document.getElementById('img-poema');
    
    // Si pide 'historia', carga 'historia.jpg' (por si acaso)
    if(nombreImagen === 'la_mejor_de_ñas_historias' || nombreImagen === 'historia') {
        nombreImagen = 'historia'; 
    }

    imgPoema.src = `imagenes/${nombreImagen}.jpg`; 
    reproductorDinamico.src = `audio/${nombreAudio}.mp3`;
    reproductorDinamico.volume = 0.8;
    reproductorDinamico.play();
}

// --- 4. HOVER ---
const items = document.querySelectorAll('.item-cancion');
const imgFrases = document.getElementById('img-frases');
items.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const nombre = item.getAttribute('data-img');
        if(imgFrases) imgFrases.src = `imagenes/${nombre}.jpg`;
    });
});

// --- 5. MONET (INICIO 21s) ---
const letraDisplay = document.getElementById('letra-actual');
const zonaLuz = document.getElementById('zona-luz');
const chispa = document.querySelector('.chispa-inicial');
const supernova = document.querySelector('.supernova');
const mensajeFinal = document.getElementById('mensaje-final-monet');
const fondoMonet = document.querySelector('.fondo-monet-oscuro');

const letras = [
    { t: 0, text: "Dale play..." },
    { t: 21.00, text: "Igual y dreno todas mis bancarias..." }, // INICIO EXACTO
    { t: 27.00, text: "Y me quedo un par de meses sin comer..." },
    { t: 32.20, text: "Y nos compro esa mansión en Las Canarias..." },
    { t: 37.60, text: "Con el muro de cristal y de Monet..." },
    { t: 43.00, text: "Igual y te regalo mi apellido..." },
    
    // CLÍMAX DE LUZ
    { t: 48.20, text: "En la forma de un anillo de papel...", special: true },
    
    { t: 55.20, text: "Igual y te me mueres para los noventa y tantos..." },
    { t: 64.00, text: "Y de corazón partido yo me muero dos semanas después..." }
];

if(audioMonet) {
    audioMonet.addEventListener('timeupdate', () => {
        const t = audioMonet.currentTime;
        letras.forEach(l => {
            if(t >= l.t && t < l.t + 6) {
                letraDisplay.innerText = l.text;
                letraDisplay.style.opacity = 1;
                
                // EXPLOSIÓN
                if(l.special) {
                    if(chispa) chispa.style.display = 'none';
                    if(supernova) supernova.classList.remove('oculto');
                    if(fondoMonet) fondoMonet.classList.add('iluminado');
                    if(mensajeFinal) setTimeout(() => mensajeFinal.classList.remove('oculto'), 2000);
                }
            }
        });
    });
}

function mostrarMensajeFinal() {
    alert("Te amo Marifer. ❤️\nEstoy listo para darte tu regalo real.");
}

// --- 6. CURSOR ---
const dot = document.querySelector('[data-cursor-dot]');
const outline = document.querySelector('[data-cursor-outline]');
window.addEventListener('mousemove', (e) => {
    const x = e.clientX; const y = e.clientY;
    dot.style.left = `${x}px`; dot.style.top = `${y}px`;
    outline.animate({ left: `${x}px`, top: `${y}px` }, { duration: 500, fill: "forwards" });
});
/* --- TODO TU JS ORIGINAL SE MANTIENE IGUAL --- */

// --- LÓGICA DEL VLOG (SIN TOCAR LO ANTERIOR) ---
function nextV(n) {
    document.querySelectorAll('.paso-v').forEach(p => p.style.display = 'none');
    const d = document.getElementById(`paso${n}`);
    if(d) d.style.display = 'block';
    if(n === 4) pausarTodosMenos(null); // Pausa música para el video
}

// Inyectamos el reset en tu función irA
const oldIrA = irA;
irA = function(id) {
    oldIrA(id);
    if(id === 'vlog') {
        nextV(1);
        pausarTodosMenos(null);
    }
}