const SUPABASE_URL = 'https://gkolaeckknwkkegsbgrn.supabase.co'; 
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrb2xhZWNra253a2tlZ3NiZ3JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODg3MjcsImV4cCI6MjA3Njc2NDcyN30.uL6VOHQx4n4MYreUDE1sIlv_p3hEqJf51oiGHwBke38'; 

// Inicializa el cliente de Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =========================================================
// 1. UTILIDADES DE LA INTERFAZ (Copiadas de Login.js)
// =========================================================

const messageElement = document.getElementById('auth-message');

function displayMessage(text, type) {
    if (!messageElement) return;

    messageElement.className = 'message-area';
    messageElement.style.display = 'block'; 
    messageElement.textContent = text; // Asegura que el texto se muestre

    if (type === 'success' || type === 'info') {
        setTimeout(() => {
            messageElement.style.display = 'none';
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
            messageElement.style.display = 'none';
            break; 
    }
}

// =========================================================
// 2. LÓGICA DE ACTUALIZACIÓN DE CONTRASEÑA
// =========================================================

const resetPasswordForm = document.getElementById('resetPasswordForm');

if (resetPasswordForm) {
    resetPasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;

        // Validación de Contraseñas
        if (newPassword !== confirmNewPassword) {
            displayMessage('Las contraseñas no coinciden. Por favor, revísalas.', 'error');
            return;
        }
        
        if (newPassword.length < 6) {
            displayMessage('La contraseña debe tener al menos 6 caracteres.', 'error');
            return;
        }

        displayMessage('Actualizando contraseña...', 'info');
        
        // CRÍTICO: Usamos la función updateUser con la nueva contraseña.
        // Esto funciona porque Supabase ya ha establecido una sesión temporal
        // con el token que viene en el enlace del correo.
        const { error } = await supabase.auth.updateUser({
            password: newPassword
        });

        if (error) {
            // Este error puede ocurrir si el token ya expiró o es inválido.
            displayMessage(`Error al restablecer: ${error.message}. Por favor, solicita un nuevo enlace.`, 'error');
        } else {
            displayMessage('🎉 ¡Contraseña actualizada con éxito! Redirigiendo a Iniciar Sesión...', 'success');
            
            // Redirige al usuario a la página de login después de un breve momento
            setTimeout(() => {
                window.location.href = 'Login.html';
            }, 3000);
        }
    });
}