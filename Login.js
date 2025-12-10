const SUPABASE_URL = 'https://gkolaeckknwkkegsbgrn.supabase.co'; 
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrb2xhZWNra253a2tlZ3NiZ3JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODg3MjcsImV4cCI6MjA3Njc2NDcyN30.uL6VOHQx4n4MYreUDE1sIlv_p3hEqJf51oiGHwBke38'; 

// Usamos window.supabase.createClient (del CDN que pusimos en el HTML)
// ¡Importante! Si usas el CDN de Supabase v2, la forma de crear el cliente es la siguiente:
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);


// =========================================================
// 1. UTILIDADES DE LA INTERFAZ
// =========================================================

const messageElement = document.getElementById('auth-message');

function displayMessage(text, type) {
if (!messageElement) return;

messageElement.className = 'message-area'; // Reinicia las clases
messageElement.textContent = text;
messageElement.style.display = 'block'; 
 // Asegura que se oculte después de un tiempo si es un éxito o info
 if (type === 'success' || type === 'info') {
setTimeout(() => {
 messageElement.style.display = 'none';
 messageElement.textContent = '';
}, 5000); 
}

 switch (type) {
 case 'success':
 messageElement.classList.add('message-success');
break;
 case 'error':
 messageElement.classList.add('message-error');
break;
case 'info':
 messageElement.classList.add('message-info');
break;
default:
messageElement.style.display = 'none'; // Si no hay tipo, oculta
messageElement.textContent = '';
break; }
}

// =========================================================
// 2. LÓGICA DE CAMBIO DE FORMULARIO (TABS)
// =========================================================

function setupFormSwitching() {
 const forms = {
 login: document.getElementById('loginForm'),
 register: document.getElementById('registerForm'),
 recover: document.getElementById('recoverPasswordForm')
 };
 const switchBtns = document.querySelectorAll('.switch-btn');
const links = document.querySelectorAll('[data-form]');

 function switchForm(targetForm) {
 // Oculta todos los formularios
Object.keys(forms).forEach(key => {
const form = forms[key];
 if (form) {
 form.classList.add('hidden');
 // Opcional: limpiar los inputs al ocultar
form.reset();
 }
 });

 // Muestra el formulario deseado
if (forms[targetForm]) {
forms[targetForm].classList.remove('hidden');
 }

 // Actualiza el estado activo de los botones de pestañas
 switchBtns.forEach(btn => {
 btn.classList.remove('active');
 // Solo activa los botones 'login' o 'register' en el switcher
 if (btn.getAttribute('data-form') === targetForm) {
 btn.classList.add('active');
}
});

// Limpia el mensaje de estado al cambiar de formulario
 displayMessage('', ''); 
 }

 // Maneja clicks en los botones de pestañas
 switchBtns.forEach(btn => {
 btn.addEventListener('click', () => {
 switchForm(btn.getAttribute('data-form'));
 });
 });

// Maneja clicks en enlaces internos (olvidaste contraseña, volver a login)
links.forEach(link => {
 link.addEventListener('click', (e) => {
 e.preventDefault();
 switchForm(link.getAttribute('data-form'));
 });
 });
}

// =========================================================
// 3. LÓGICA DE AUTENTICACIÓN SUPABASE
// =========================================================

 const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
 const recoverForm = document.getElementById('recoverPasswordForm');

/// --- A. LOGIN ---
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        displayMessage('Iniciando sesión...', 'info');

        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
            displayMessage(`Error de acceso: ${error.message}`, 'error');
        } else if (data.session) {
            // ¡SOLUCIÓN CRÍTICA DE REDIRECCIÓN!
            localStorage.setItem('supabaseUserID', data.user.id);
            displayMessage('¡Bienvenido! Redirigiendo...', 'success');
            
            // Elimina el setTimeout y redirige directamente
            window.location.href = 'Perfil.html'; 
        }
    });
}

// --- B. REGISTRO ---
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        // ... (código de validación) ...

        const { data, error } = await supabase.auth.signUp({
            // ... (código de registro) ...
        });

        if (error) {
            displayMessage(`Error de registro: ${error.message}`, 'error');
        } else if (data.user && data.user.identities.length === 0) {
            // Requiere verificación de correo (no redirigimos)
            displayMessage('¡Registro exitoso! Por favor, revisa tu correo electrónico para confirmar tu cuenta.', 'success');
        } else if (data.session) {
            // Usuario logueado inmediatamente (NO requiere verificación)
            localStorage.setItem('supabaseUserID', data.user.id);
            displayMessage('¡Cuenta creada! Redirigiendo...', 'success');
            
            // ¡ELIMINAMOS EL SETTIMEOUT Y REDIRIGIMOS DIRECTAMENTE!
            window.location.href = 'Perfil.html'; 
        } else {
            // Mensaje general de éxito si data.user está presente
            displayMessage('Registro completo. Por favor, revisa tu email para el enlace de confirmación.', 'success');
            
            // Opcional: Redirigir a Login si se espera la verificación por email (recomendado)
            // setTimeout(() => { switchForm('login'); }, 3000);
        }
    });
}

// --- C. RECUPERACIÓN DE CONTRASEÑA ---
if (recoverForm) {
    recoverForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('recoverEmail').value;
        
        displayMessage('Enviando enlace de recuperación...', 'info');

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            // CRÍTICO: Usaremos un path relativo para que funcione en desarrollo/producción
            // Supabase enviará el token como un hash (#access_token=...) a esta URL.
            // La página a la que redirige debe tener lógica para manejar ese token y pedir la nueva contraseña.
            redirectTo: window.location.origin + '/resetcontraseña.html' // URL más específica para el reseteo
        });

        if (error) {
            displayMessage(`Error al enviar el enlace: ${error.message}`, 'error');
        } else {
            // El mensaje de éxito es fundamental aquí
            displayMessage('✅ ¡Enlace enviado! Revisa tu correo electrónico para restablecer tu contraseña.', 'success');
        }
    });
}


// Inicialización
document.addEventListener('DOMContentLoaded', () => {
 setupFormSwitching();
 displayMessage('','');
 setupAuthForms();
});