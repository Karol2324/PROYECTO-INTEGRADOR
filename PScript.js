// Configuración de Supabase 
const SUPABASE_URL = 'https://gkolaeckknwkkegsbgrn.supabase.co'; 
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrb2xhZWNra253a2tlZ3NiZ3JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODg3MjcsImV4cCI6MjA3Njc2NDcyN30.uL6VOHQx4n4MYreUDE1sIlv_p3hEqJf51oiGHwBke38'; 
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Referencias a elementos del DOM
const currentPointsEl = document.getElementById('current-points');
const usernameDisplayEl = document.getElementById('username-display');
const rewardsListEl = document.getElementById('rewards-list');

const userNameEl = document.getElementById('user-name');
const userEmailEl = document.getElementById('user-email');
const userAddressEl = document.getElementById('user-address'); 
const simulateButton = document.getElementById('simulate-purchase');
const logoutButton = document.getElementById('logout-btn');


// =========================================================
// LÓGICA DE DATOS Y PUNTOS (Tabla: usuarios)
// =========================================================

/**
 * Obtiene los datos del usuario (puntos, nombre, apellido) desde la tabla 'usuarios'.
 * @param {string} userId - El ID del usuario autenticado.
 */
async function fetchUserProfile(userId) {
    let { data: usuario, error: userError } = await supabase
        .from('usuarios')
        .select('puntos_acumulados, nombre, apellido')
        .eq('id', userId)
        .single();

    if (userError) {
        console.error('Error al obtener perfil de usuario:', userError.message);
        // Si no se encuentra el perfil, crea un objeto básico para evitar errores.
        return null; 
    }
    
    // Actualizar el DOM con los datos
    if (usuario) {
        const fullName = `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || "Corredor Felino";
        
        // Asignar datos al HTML
        currentPointsEl.textContent = usuario.puntos_acumulados || 0;
        usernameDisplayEl.textContent = fullName;
        userNameEl.textContent = fullName;
        userAddressEl.textContent = 'No registrada. Edita tus datos para agregarla.';
    }

    return usuario;
}

/**
 * Incrementa los puntos del usuario en la base de datos (simulación de compra).
 * @param {string} userId - El ID del usuario autenticado.
 * @param {number} amount - Monto de la compra simulada.
 */
async function updatePoints(userId, amount) {
    const pointsToAdd = Math.floor(amount / 1000) * 10; // 10 puntos por cada $1,000 COP
    
    // 1. Obtener los puntos actuales del usuario
    const { data: currentUser, error: fetchError } = await supabase
        .from('usuarios')
        .select('puntos_acumulados')
        .eq('id', userId)
        .single();
        
    if (fetchError || !currentUser) {
        alert('Error: No se pudo actualizar el perfil. Verifica la relación del ID.');
        return;
    }

    const newPoints = currentUser.puntos_acumulados + pointsToAdd;
    
    // 2. Actualizar la tabla 'usuarios'
    const { error: updateError } = await supabase
        .from('usuarios')
        .update({ puntos_acumulados: newPoints }) 
        .eq('id', userId);

    if (updateError) {
        alert('Error al actualizar los puntos en la BD.');
    } else {
        // 3. Actualizar la interfaz y premios
        currentPointsEl.textContent = newPoints;
        alert(`¡Felicidades! Ganaste ${pointsToAdd} puntos. Total actual: ${newPoints}`);
        await fetchAndRenderRewards(newPoints);
    }
}


// =========================================================
// LÓGICA DE PREMIOS (Tabla: productosexclusivos)
// =========================================================

/**
 * Carga los premios desde la BD y genera las tarjetas.
 * @param {number} userPoints - Los puntos actuales del usuario.
 */
async function fetchAndRenderRewards(userPoints) {
    rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Cargando premios...</p>`;

    // CAMBIO CRÍTICO: Usamos la tabla 'productosexclusivos'
    let { data: rewards, error: rewardsError } = await supabase
        .from('productosexclusivos')
        .select('nombre_producto, descripcion, costo_puntos')
        .eq('activo', true) 
        .order('costo_puntos', { ascending: true });
        
    if (rewardsError) {
        rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Error al cargar premios: ${rewardsError.message}</p>`;
        return;
    }

    if (rewards.length === 0) {
        rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Actualmente no hay premios disponibles para canjear.</p>`;
        return;
    }

    rewardsListEl.innerHTML = ''; 
    
    rewards.forEach(reward => {
        const cost = reward.costo_puntos;
        const canRedeem = userPoints >= cost;
        const listItem = document.createElement('li');
        listItem.classList.add('reward-card');
        
        listItem.innerHTML = `
            <h4>${reward.nombre_producto}</h4>
            <p class="reward-description">${reward.descripcion}</p>
            <p class="reward-cost">Costo: <span>${cost} Puntos</span></p>
            <button class="btn-primary redeem-btn" data-cost="${cost}" ${canRedeem ? '' : 'disabled'}>
                ${canRedeem ? 'Canjear' : `Faltan ${cost - userPoints} Pts`}
            </button>
        `;
        
        const redeemBtn = listItem.querySelector('.redeem-btn');
        if (canRedeem) {
            // Ejemplo de canjeo (aquí se implementaría la lógica de Supabase para restar puntos)
            redeemBtn.addEventListener('click', () => alert(`Premio "${reward.nombre_producto}" canjeado (Simulación).`));
        }

        rewardsListEl.appendChild(listItem);
    });
}


// =========================================================
// 🚀 INICIALIZACIÓN - SOLUCIÓN AL ACCESO RESTRINGIDO
// =========================================================

/**
 * Función principal que maneja la vista del perfil basado en el estado de autenticación.
 */
async function handleUserSession(user) {
    const profileContent = document.getElementById('profile-content');
    const authModal = document.getElementById('auth-modal');
    
    if (user) {
        // AUTENTICADO: Mostrar contenido de perfil
        profileContent.classList.remove('hidden');
        authModal.classList.add('hidden');
        
        // 1. Asignar el correo del usuario (desde el objeto Auth)
        userEmailEl.textContent = user.email;

        // 2. Cargar datos de perfil y puntos
        const profile = await fetchUserProfile(user.id);
        const currentPoints = profile ? profile.puntos_acumulados || 0 : 0;
        
        // 3. Renderizar los premios
        await fetchAndRenderRewards(currentPoints);
        
        // 4. Configurar botones (solo si están visibles)
        if (logoutButton) {
             logoutButton.addEventListener('click', async () => {
                await supabase.auth.signOut();
                window.location.href = 'Login.html';
            });
        }
        if (simulateButton) {
            simulateButton.addEventListener('click', () => {
                updatePoints(user.id, 15000); 
            });
        }
   
} else {
    // No AUTENTICADO: Ocultar perfil y MOSTRAR modal
    profileContent.classList.add('hidden');     // Oculta el perfil
    authModal.classList.remove('hidden');     // MUESTRA el modal (CRÍTICO)
    // No debería haber redirección inmediata aquí.
}
}

// Escucha el evento de cambio de estado de autenticación.
// Esto es CRUCIAL para capturar al usuario inmediatamente después de la redirección de login.
document.addEventListener('DOMContentLoaded', () => {
    supabase.auth.onAuthStateChange((event, session) => {
        // La sesión.user es el objeto de usuario. Si está presente, el usuario está logueado.
        handleUserSession(session?.user);
    });
});