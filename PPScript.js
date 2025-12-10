// Configuración de Supabase (Mantenemos tus claves)
const SUPABASE_URL = 'https://gkolaeckknwkkegsbgrn.supabase.co'; 
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrb2xhZWNra253a2tlZ3NiZ3JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODg3MjcsImV4cCI6MjA3Njc2NDcyN30.uL6VOHQx4n4MYreUDE1sIlv_p3hEqJf51oiGHwBke38';  
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Referencias a elementos del DOM (IDs del HTML revisado)
const currentPointsEl = document.getElementById('current-points');
const usernameDisplayEl = document.getElementById('username-display');
const rewardsListEl = document.getElementById('rewards-list');

const userNameEl = document.getElementById('user-name');
const userEmailEl = document.getElementById('user-email');
const userAddressEl = document.getElementById('user-address'); // Asumimos que agregarás esta columna a 'usuarios'

// =========================================================
// LÓGICA DE DATOS Y PUNTOS (Tabla: usuarios)
// =========================================================

/**
 * 1. Obtiene los datos del usuario (incluidos los puntos, nombre, y apellido).
 * @param {string} userId - El ID del usuario autenticado (del auth.users).
 */
async function fetchUserProfile(userId) {
    // CAMBIO CRÍTICO: Usamos la tabla 'usuarios'
    let { data: usuario, error: userError } = await supabase
        .from('usuarios')
        .select('puntos_acumulados, nombre, apellido') // Seleccionamos las columnas que necesitamos
        .eq('id', userId)
        .single();

    if (userError) {
        console.error('Error al obtener perfil de usuario:', userError.message);
        return {}; 
    }
    
    // 2. Actualizar el DOM con los datos
    if (usuario) {
        // Puntos
        currentPointsEl.textContent = usuario.puntos_acumulados || 0;
        
        // Datos de Usuario
        const fullName = `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || "Corredor Felino";
        
        usernameDisplayEl.textContent = fullName;
        userNameEl.textContent = fullName;
        // userAddressEl se actualizará si se agrega la columna de dirección a 'usuarios'
        userAddressEl.textContent = 'No registrada. Agrega la columna `direccion` a tu tabla `usuarios`.';
    }

    return usuario;
}

/**
 * 1. Incrementa los puntos del usuario en la base de datos (simulación de compra).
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
        console.error('Error al obtener puntos actuales:', fetchError ? fetchError.message : "Usuario no encontrado");
        alert('Error: No se pudo actualizar el perfil. Verifica que el ID exista en la tabla `usuarios`.');
        return;
    }

    const newPoints = currentUser.puntos_acumulados + pointsToAdd;
    
    // 2. Actualizar la tabla 'usuarios' con el nuevo total de puntos
    const { error: updateError } = await supabase
        .from('usuarios')
        .update({ puntos_acumulados: newPoints }) // CAMBIO CRÍTICO: usamos el nombre de columna correcto
        .eq('id', userId);

    if (updateError) {
        console.error('Error al actualizar puntos:', updateError.message);
        alert('Error al actualizar los puntos en la BD.');
    } else {
        // 3. Actualizar la interfaz de usuario
        currentPointsEl.textContent = newPoints;
        alert(`¡Felicidades! Ganaste ${pointsToAdd} puntos. Total actual: ${newPoints}`);
        // Volver a dibujar los premios
        await fetchAndRenderRewards(newPoints);
    }
}

// =========================================================
// LÓGICA DE PREMIOS (Tabla: productosexclusivos)
// =========================================================

/**
 * 2. Carga los premios desde la BD y genera las tarjetas.
 * @param {number} userPoints - Los puntos actuales del usuario.
 */
async function fetchAndRenderRewards(userPoints) {
    rewardsListEl.innerHTML = ''; // Limpiar lista
    rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Cargando premios...</p>`;

    // CAMBIO CRÍTICO: Usamos la tabla 'productosexclusivos' y la columna 'costo_puntos'
    let { data: rewards, error: rewardsError } = await supabase
        .from('productosexclusivos')
        .select('nombre_producto, descripcion, costo_puntos')
        .eq('activo', true) // Solo activos
        .order('costo_puntos', { ascending: true });
        
    if (rewardsError) {
        console.error('Error al cargar premios:', rewardsError.message);
        rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Error al cargar premios: ${rewardsError.message}</p>`;
        return;
    }

    if (rewards.length === 0) {
        rewardsListEl.innerHTML = `<p data-key="exclusiveMessage">Actualmente no hay premios disponibles para canjear.</p>`;
        return;
    }

    rewardsListEl.innerHTML = ''; // Limpiamos el mensaje de carga
    
    rewards.forEach(reward => {
        const canRedeem = userPoints >= reward.costo_puntos; // Usamos el nombre de columna correcto
        const listItem = document.createElement('li');
        listItem.classList.add('reward-card');
        
        // Estructura de la tarjeta
        listItem.innerHTML = `
            <h4>${reward.nombre_producto}</h4>
            <p class="reward-description">${reward.descripcion}</p>
            <p class="reward-cost">Costo: <span>${reward.costo_puntos} Puntos</span></p>
            <button class="btn-primary redeem-btn" data-cost="${reward.costo_puntos}" ${canRedeem ? '' : 'disabled'}>
                ${canRedeem ? 'Canjear' : `Faltan ${reward.costo_puntos - userPoints} Pts`}
            </button>
        `;
        
        // Lógica de canjeo (simulación)
        const redeemBtn = listItem.querySelector('.redeem-btn');
        if (canRedeem) {
            redeemBtn.addEventListener('click', () => alert(`Premio "${reward.nombre_producto}" canjeado (Simulación).`));
        }

        rewardsListEl.appendChild(listItem);
    });
}



// =========================================================
// INICIALIZACIÓN CON LISTENER DE SUPABASE
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    
    const profileContent = document.getElementById('profile-content');
    const authModal = document.getElementById('auth-modal');

    // Usamos el listener de Supabase para manejar cualquier cambio de estado (incluyendo el login/redirect)
    supabase.auth.onAuthStateChange(async (event, session) => {
        const user = session?.user;

        // Ocultar/Mostrar secciones
        if (user) {
            // Usuario AUTENTICADO
            profileContent.classList.remove('hidden');
            authModal.classList.add('hidden');
            
            // Asignar el correo del usuario
            document.getElementById('user-email').textContent = user.email;

            // Cargar datos de perfil y puntos
            const profile = await fetchUserProfile(user.id);
            const currentPoints = profile ? profile.puntos_acumulados || 0 : 0;
            
            // Renderizar los premios
            await fetchAndRenderRewards(currentPoints);
            
            // Configurar botón de Cerrar Sesión (Se mantiene igual)
            document.getElementById('logout-btn').addEventListener('click', async () => {
                await supabase.auth.signOut();
                window.location.href = 'Login.html';
            });

            // Configurar botón de Simulación de Compra
            document.getElementById('simulate-purchase').addEventListener('click', () => {
                updatePoints(user.id, 15000); 
            });
            
        } else {
            // No AUTENTICADO (o sesión cerrada)
            profileContent.classList.add('hidden');
            authModal.classList.remove('hidden');
            // Opcional: Redirigir si la sesión termina
            if (event === 'SIGNED_OUT') {
                // window.location.href = 'Login.html';
            }
        }
    });
});