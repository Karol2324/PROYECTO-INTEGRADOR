// =========================================================
// NosotrosScript.js - Funcionalidad para páginas de contenido simple
// Incluye: Internacionalización (i18n), Tema Oscuro, Menú Móvil
// Excluye: Lógica del Menú y del Carrito de Compras
// =========================================================

// 1. DICCIONARIO DE TRADUCCIONES
// Asegúrate de que este diccionario esté completo con las claves
// usadas en el HTML de Nosotros.html
const translations = {
    es: {
        pageTitle: 'Nosotros | Speedy Cat Cafe',
        navHome: 'Inicio',
        navMenu: 'Menú',
        navUs: 'Nosotros',
        navProfile: 'Mi Perfil',
        navLogin: 'Login',
        
        // Títulos de la página "Nosotros"
        aboutTitle: 'Nuestra Misión y Visión',
        missionTitle: 'Misión',
        missionText: 'Ser el primer Cat Cafe de Especialidad que combina la velocidad del servicio con la calidez y el encanto felino. Ofrecer café de alta calidad y comida rápida deliciosa en un ambiente que promueve la adopción y el bienestar animal.',
        visionTitle: 'Visión',
        visionText: 'Consolidarnos como la cadena de Cat Cafés líder a nivel nacional, expandiendo nuestro modelo de negocio que integra la excelencia gastronómica con una causa social, transformando la experiencia de tomar café en un acto de amor y velocidad.',
        valuesTitle: 'Nuestros Valores',
        valueSpeed: 'Velocidad y Eficiencia.',
        valueQuality: 'Calidad en cada Taza y Plato.',
        valueLove: 'Amor y Respeto por los Animales.',
        valueInnovation: 'Innovación y Energía.',
        
        // Footer (Asegúrate de que esta clave coincida con la usada en el HTML del footer)
        footerTextFinal: '© 2025 Speedy Cat Cafe. Todos los derechos reservados.',
    },
    en: {
        pageTitle: 'About Us | Speedy Cat Cafe',
        navHome: 'Home',
        navMenu: 'Menu',
        navUs: 'About Us',
        navProfile: 'My Profile',
        navLogin: 'Login',

        // Titles for "About Us" page
        aboutTitle: 'Our Mission and Vision',
        missionTitle: 'Mission',
        missionText: 'To be the first Specialty Cat Cafe that combines service speed with feline warmth and charm. To offer high-quality coffee and delicious fast food in an environment that promotes adoption and animal welfare.',
        visionTitle: 'Vision',
        visionText: 'To consolidate ourselves as the leading Cat Cafe chain nationwide, expanding our business model that integrates gastronomic excellence with a social cause, transforming the experience of drinking coffee into an act of love and speed.',
        valuesTitle: 'Our Values',
        valueSpeed: 'Speed and Efficiency.',
        valueQuality: 'Quality in Every Cup and Dish.',
        valueLove: 'Love and Respect for Animals.',
        valueInnovation: 'Innovation and Energy.',
        
        // Footer
        footerTextFinal: '© 2025 Speedy Cat Cafe. All rights reserved.',
    }
};

/** Aplica las traducciones a los elementos del DOM. */
function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-key]');
    const t = translations[lang];

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    document.title = t.pageTitle;
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('data-lang', lang); // Actualiza el atributo lang en <html>
}

// 2. MANEJO DE TEMA CLARO/OSCURO

function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    function applyTheme(isDark) {
        if (isDark) {
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
            if (themeToggle) themeToggle.querySelector('i').className = 'fas fa-sun'; // Ícono de Sol
        } else {
            body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
            if (themeToggle) themeToggle.querySelector('i').className = 'fas fa-moon'; // Ícono de Luna
        }
    }

    // Inicializar el tema al cargar la página
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    // Event Listener para cambiar el tema
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.contains('dark-theme');
            applyTheme(!isDark);
        });
    }
}

// 3. NAVEGACIÓN RESPONSIVE

function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-desktop');
    if (navLinks) {
        navLinks.classList.toggle('open');
        const isExpanded = navLinks.classList.contains('open');
        document.querySelector('.mobile-menu-btn').setAttribute('aria-expanded', isExpanded);
    }
}
window.toggleMobileMenu = toggleMobileMenu; // Hacerla accesible globalmente


// 4. INICIALIZACIÓN GLOBAL

document.addEventListener('DOMContentLoaded', () => {
    // 4.1. Configuración de Tema
    setupThemeToggle(); 

    // 4.2. Configuración de Idioma
    const langSelector = document.getElementById('language-selector');
    const initialLang = localStorage.getItem('language') || 'es';

    // Establece el idioma inicial
    if (langSelector) {
        langSelector.value = initialLang;
        langSelector.addEventListener('change', (e) => setLanguage(e.target.value));
    }
    // Aplica el idioma al cargar (necesario incluso si el selector está ausente)
    setLanguage(initialLang);
});