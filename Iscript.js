// 1. DICCIONARIO DE TRADUCCIONES
const translations = {
    es: {
        pageTitle: 'Inicio | Speedy Cat Cafe',
        navHome: 'Inicio',
        navMenu: 'Menú',
        navUs: 'Nosotros',
        navProfile: 'Mi Perfil',
        navLogin: 'Login',
        
        // Contenido de la Página de Inicio (Index)
        heroTitle: '¡Speedy Up With Your Day Paws!',
        heroSubtitle: 'Café de especialidad y deliciosa comida.',
        heroCTA: 'Ver Menú Completo',
        
        historyTitle: 'Nuestra Historia',
        historyParagraph1: 'Speedy Cat Cafe nació de la pasión por la velocidad, el buen café de especialidad y el amor incondicional por los gatos. Queríamos crear un espacio donde la energía de la ciudad se encontrara con la calma felina.',
        historyParagraph2: 'Desde nuestro primer día, nuestra misión ha sido doble: ofrecer un servicio "Speedy Up" con platos rápidos y deliciosos, y ser un puente para que los gatos rescatados encuentren un hogar amoroso a través de nuestro programa de adopción.',
        historyParagraph3: 'Hoy somos más que un café; somos un pit stop de energía y un refugio para aquellos que necesitan una pausa rápida con un ronroneo. ¡Gracias por ser parte de nuestra historia!',
        
        // Footer (Usamos la misma clave para todos los párrafos, aunque idealmente deberían ser únicas si el contenido cambiara)
        footerText: '© 2025 Speedy Cat Cafe. Todos los derechos reservados.',
    },
    en: {
        pageTitle: 'Home | Speedy Cat Cafe',
        navHome: 'Home',
        navMenu: 'Menu',
        navUs: 'About Us',
        navProfile: 'My Profile',
        navLogin: 'Login',

        // Content for the Home Page (Index)
        heroTitle: 'Speedy Up With Your Day Paws!',
        heroSubtitle: 'Specialty coffee and delicious food.',
        heroCTA: 'View Full Menu',

        historyTitle: 'Our History',
        historyParagraph1: 'Speedy Cat Cafe was born from a passion for speed, good specialty coffee, and unconditional love for cats. We wanted to create a space where the energy of the city met feline calm.',
        historyParagraph2: 'Since our first day, our mission has been twofold: to offer "Speedy Up" service with quick and delicious dishes, and to be a bridge for rescued cats to find loving homes through our adoption program.',
        historyParagraph3: 'Today we are more than a cafe; we are an energy pit stop and a refuge for those who need a quick break with a purr. Thank you for being part of our history!',
        
        // Footer
        footerText: '© 2025 Speedy Cat Cafe. All rights reserved.',
    }
};

/**
 * Aplica las traducciones a los elementos del DOM.
 * @param {string} lang - El código de idioma ('es' o 'en').
 */
function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-key]');
    const t = translations[lang];

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (t[key]) {
            // Asumimos que los data-key en Index.html son de contenido de texto
            el.textContent = t[key];
        }
    });

    // Actualiza el título de la página y el atributo lang del HTML
    document.title = t.pageTitle;
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('data-lang', lang);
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
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        if (mobileBtn) mobileBtn.setAttribute('aria-expanded', isExpanded);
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
    // Aplica el idioma al cargar
    setLanguage(initialLang);
});