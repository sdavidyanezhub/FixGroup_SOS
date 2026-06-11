// Inicio AOS (animaciones al hacer scroll)
AOS.init({ once: true }); // instrucción/expresión JavaScript
// línea en blanco para legibilidad
// Mostrar año actual en el footer
document.getElementById('year').textContent = new Date().getFullYear(); // acceso/manipulación del DOM
// línea en blanco para legibilidad
// Menú móvil
const btnMenu = document.getElementById('btn-menu'); // declaración de variable/constante 'btnMenu'
const menu = document.getElementById('menu'); // declaración de variable/constante 'menu'
btnMenu.addEventListener('click', () => { // declaración/definición de función o callback
  menu.classList.toggle('open'); // instrucción/expresión JavaScript
  btnMenu.setAttribute('aria-expanded', menu.classList.contains('open')); // instrucción/expresión JavaScript
}); // cierre de bloque o función
// línea en blanco para legibilidad
// Validación sencilla del formulario de contacto
const form = document.getElementById('contact-form'); // declaración de variable/constante 'form'
const fields = ['name', 'email', 'message']; // declaración de variable/constante 'fields'
// línea en blanco para legibilidad
function showError(id, msg){ // declaración/definición de función o callback
  const el = document.getElementById(id); // declaración de variable/constante 'el'
  el.parentElement.querySelector('.error').textContent = msg; // acceso/manipulación del DOM
} // cierre de bloque o función
// línea en blanco para legibilidad
function clearError(id){ // declaración/definición de función o callback
  const el = document.getElementById(id); // declaración de variable/constante 'el'
  el.parentElement.querySelector('.error').textContent = ''; // acceso/manipulación del DOM
} // cierre de bloque o función
// línea en blanco para legibilidad
function isEmail(v){ // declaración/definición de función o callback
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); // retorno de valor desde una función
} // cierre de bloque o función
// línea en blanco para legibilidad
form.addEventListener('submit', (e) => { // declaración/definición de función o callback
  e.preventDefault(); // instrucción/expresión JavaScript
  let ok = true; // declaración de variable/constante 'ok'
// línea en blanco para legibilidad
  const name = form.name.value.trim(); // declaración de variable/constante 'name'
  const email = form.email.value.trim(); // declaración de variable/constante 'email'
  const message = form.message.value.trim(); // declaración de variable/constante 'message'
// línea en blanco para legibilidad
  if(name.length < 2){ showError('name','Ingresa tu nombre.'); ok = false; } else { clearError('name'); } // cierre de bloque o función
  if(!isEmail(email)){ showError('email','Ingresa un email válido.'); ok = false; } else { clearError('email'); } // cierre de bloque o función
  if(message.length < 10){ showError('message','Escribe un mensaje más descriptivo.'); ok = false; } else { clearError('message'); } // cierre de bloque o función
// línea en blanco para legibilidad
  if(ok){ // instrucción/expresión JavaScript
    // Aquí podrías integrar un servicio real (Formspree, EmailJS, backend propio, etc.)
    alert('¡Gracias! Tu mensaje fue enviado (demo).'); // instrucción/expresión JavaScript
    form.reset(); // instrucción/expresión JavaScript
  } // cierre de bloque o función
}); // cierre de bloque o función
// línea en blanco para legibilidad
// Botón de descarga de CV (refuerza comportamiento del atributo download)
const btnCv = document.getElementById('btn-cv'); // declaración de variable/constante 'btnCv'
btnCv.addEventListener('click', (e) => { // declaración/definición de función o callback
  // Si quisieras registrar métricas, podrías hacerlo aquí.
  // El atributo 'download' en el <a> ya fuerza la descarga en la mayoría de navegadores.
}); // cierre de bloque o función

// =============================================
// GRÁFICAS RADAR — habilidades por integrante
// =============================================

// Configuración visual compartida para los 3 radares
const radarDefaults = {
  type: 'radar',
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 25,
          color: '#8888a8',
          font: { size: 10 },
          backdropColor: 'transparent'
        },
        grid:        { color: 'rgba(147,51,234,.20)' },
        angleLines:  { color: 'rgba(147,51,234,.25)' },
        pointLabels: { color: '#c084fc', font: { size: 11, weight: '600' } }
      }
    }
  }
};

// ── Juan José Rojo — hardware y redes físicas ──
new Chart(document.getElementById('chart-jr'), {
  ...radarDefaults,
  data: {
    labels: ['Hardware', 'Redes', 'Instalaciones', 'Diagnóstico', 'Velocidad'],
    datasets: [{
      data: [95, 85, 90, 88, 92],
      backgroundColor:   'rgba(147,51,234,.20)',
      borderColor:       '#9333ea',
      pointBackgroundColor: '#c084fc',
      borderWidth: 2,
      pointRadius: 4
    }]
  }
});

// ── Miguel Ángel Cárdenas — desarrollo y diseño ──
new Chart(document.getElementById('chart-mc'), {
  ...radarDefaults,
  data: {
    labels: ['PHP', 'JavaScript', 'Diseño web', 'MySQL', 'Calidad'],
    datasets: [{
      data: [88, 85, 92, 80, 95],
      backgroundColor:   'rgba(147,51,234,.20)',
      borderColor:       '#9333ea',
      pointBackgroundColor: '#c084fc',
      borderWidth: 2,
      pointRadius: 4
    }]
  }
});

// ── Samuel Yánez — análisis y bases de datos ──
new Chart(document.getElementById('chart-sy'), {
  ...radarDefaults,
  data: {
    labels: ['Bases de datos', 'Análisis', 'Infraestructura', 'Seguridad', 'Versatilidad'],
    datasets: [{
      data: [93, 90, 82, 88, 91],
      backgroundColor:   'rgba(147,51,234,.20)',
      borderColor:       '#9333ea',
      pointBackgroundColor: '#c084fc',
      borderWidth: 2,
      pointRadius: 4
    }]
  }
});
