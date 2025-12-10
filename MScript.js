// =========================================================
// 1. DICCIONARIO DE TRADUCCIONES
// =========================================================

const translations = {
    es: {
        pageTitle: 'Menú | Speedy Cat Cafe',
        navHome: 'Inicio',
        navMenu: 'Menú',
        navUs: 'Nosotros',
        navProfile: 'Mi Perfil',
        navLogin: 'Login',
        
        // Títulos y filtros del Menú
        menuTitle: 'Menú de Comidas',
        filterAll: 'Todo el Menú',
        filterEmpanadas: 'Empanadas',
        filterArepas: 'Arepas',
        filterBurgers: 'Burgers',
        filterPatacones: 'Patacones',
        filterDrinks: 'Bebidas',
        filterDelicias: 'Platos Fuertes / Postres',
        filterCombos: 'Combos',

        // Títulos de Categoría (usados en <h3>)
        titleEmpanadas: 'Empanadas Felinas',
        titleArepas: 'Arepas a la Carrera',
        titleBurgers: 'Burgers al Volante',
        titlePatacones: 'Patacones en la Pista',
        titleDrinks: 'Bebidas a toda Marcha',
        titleDelicias: 'Delicias Felinas',
        titleCombos: 'Combos Rápidos',
        
        // Carrito
        cartEmpty: 'El carrito está vacío.',
        btnCheckout: 'Finalizar Pedido',

        // Formulario de Pedido (NUEVO)
        formTitle: 'Detalles del Pedido',
        legendDelivery: 'Método de Entrega',
        optionPickup: 'Recoger en Tienda',
        optionDelivery: 'Domicilio',
        labelAddress: 'Dirección de Entrega:',
        labelName: 'Nombre Completo:',
        labelPhone: 'Teléfono / WhatsApp:',
        labelFrequent: 'Soy cliente frecuente',
        legendPayment: 'Método de Pago',
        paymentCash: 'Efectivo',
        paymentTransfer: 'Transferencia Bancaria',
        paymentWallet: 'Billetera Digital (Nequi/Daviplata)',
        paymentBreB: 'Bre-B',
        btnSubmitOrder: 'Confirmar Pedido',
        successMessage: '¡Gracias, {name}! Tu pedido se ha confirmado. Ahora serás redirigido a WhatsApp para finalizar la transacción.',
        errorMessage: 'El carrito está vacío. Por favor, agrega productos para continuar.',
        
        // Footer
        footerText: '© 2025 Speedy Cat Cafe. Todos los derechos reservados.',
    },
    en: {
        pageTitle: 'Menu | Speedy Cat Cafe',
        navHome: 'Home',
        navMenu: 'Menu',
        navUs: 'About Us',
        navProfile: 'My Profile',
        navLogin: 'Login',

        // Títulos y filtros del Menú
        menuTitle: 'Food Menu',
        filterAll: 'Full Menu',
        filterEmpanadas: 'Empanadas',
        filterArepas: 'Arepas',
        filterBurgers: 'Burgers',
        filterPatacones: 'Patacones',
        filterDrinks: 'Drinks',
        filterDelicias: 'Main Dishes / Desserts',
        filterCombos: 'Combos',

        // Títulos de Categoría (usados en <h3>)
        titleEmpanadas: 'Feline Empanadas',
        titleArepas: 'On-the-Run Arepas',
        titleBurgers: 'Speedy Burgers',
        titlePatacones: 'Patacones on the Track',
        titleDrinks: 'Full-Throttle Drinks',
        titleDelicias: 'Feline Delicacies',
        titleCombos: 'Quick Combos',

        // Carrito
        cartEmpty: 'The cart is empty.',
        btnCheckout: 'Complete Order',

        // Formulario de Pedido (NUEVO)
        formTitle: 'Order Details',
        legendDelivery: 'Delivery Method',
        optionPickup: 'Store Pickup',
        optionDelivery: 'Delivery',
        labelAddress: 'Delivery Address:',
        labelName: 'Full Name:',
        labelPhone: 'Phone / WhatsApp:',
        labelFrequent: 'I am a frequent customer',
        legendPayment: 'Payment Method',
        paymentCash: 'Cash',
        paymentTransfer: 'Bank Transfer',
        paymentWallet: 'Digital Wallet (Nequi/Daviplata)',
        paymentBreB: 'Bre-B',
        btnSubmitOrder: 'Confirm Order',
        successMessage: 'Thank you, {name}! Your order is confirmed. You will now be redirected to WhatsApp to finalize the transaction.',
        errorMessage: 'The cart is empty. Please add products to continue.',

        // Footer
        footerText: '© 2025 Speedy Cat Cafe. All rights reserved.',
    }
};

/** Aplica las traducciones a los elementos del DOM. */
function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-key]');
    const t = translations[lang];

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (t[key]) {
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'tel')) {
                el.placeholder = t[key];
            } else if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
                el.textContent = t[key];
            }
        }
    });

    // Casos especiales (elementos sin data-key que necesitan traducción)
    const emptyMessage = document.querySelector('.cart-empty-message');
    if (emptyMessage) {
        emptyMessage.textContent = t.cartEmpty;
    }

    document.title = t.pageTitle;
    localStorage.setItem('language', lang);
}


// =========================================================
// 2. MANEJO DE TEMA CLARO/OSCURO
// =========================================================

function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    function applyTheme(isDark) {
        if (isDark) {
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
            if (themeToggle) themeToggle.querySelector('i').className = 'fas fa-sun';
        } else {
            body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
            if (themeToggle) themeToggle.querySelector('i').className = 'fas fa-moon';
        }
    }

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.contains('dark-theme');
            applyTheme(!isDark);
        });
    }
}


// =========================================================
// 3. NAVEGACIÓN RESPONSIVE
// =========================================================

function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-desktop');
    if (navLinks) {
        navLinks.classList.toggle('open');
        const isExpanded = navLinks.classList.contains('open');
        document.querySelector('.mobile-menu-btn').setAttribute('aria-expanded', isExpanded);
    }
}
window.toggleMobileMenu = toggleMobileMenu;


// =========================================================
// 4. FILTRO DE MENÚ
// =========================================================

function setupMenuFilters() {
    const filterContainer = document.getElementById('menu-filters');
    const menuCategories = document.querySelectorAll('#menu-container > .menu-category');

    if (!filterContainer || menuCategories.length === 0) {
        return;
    }

    function filterMenu(filterValue) {
        menuCategories.forEach(category => {
            const categoryName = category.getAttribute('data-category');

            if (filterValue === 'all' || categoryName === filterValue) {
                category.style.display = 'block'; 
            } else {
                category.style.display = 'none'; 
            }
        });
    }

    filterContainer.addEventListener('click', (e) => {
        const target = e.target;

        if (target.classList.contains('filter-btn')) {
            const filterValue = target.getAttribute('data-filter');

            document.querySelectorAll('#menu-filters .filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            target.classList.add('active');

            filterMenu(filterValue);
        }
    });

    filterMenu('all');
}


// =========================================================
// 5. LÓGICA DEL CARRITO DE COMPRAS (Shopping Cart)
// =========================================================
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || []; 
const lang = localStorage.getItem('language') || 'es'; // Se deja como global

/** Guarda el carrito en el LocalStorage. */
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

/** Obtiene el total del carrito como número. */
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/** Renderiza la lista de ítems en el HTML del carrito. */
function renderCart() {
    const list = document.getElementById('cart-items-list');
    const totalElement = document.getElementById('cart-total');
    const checkoutButton = document.getElementById('open-checkout-modal');

    if (!list || !totalElement || !checkoutButton) return;

    list.innerHTML = '';

    const total = getCartTotal();
    const emptyMessageKey = translations[lang]?.cartEmpty || 'El carrito está vacío.';

    if (cart.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.classList.add('cart-empty-message');
        emptyLi.textContent = emptyMessageKey;
        list.appendChild(emptyLi);
        totalElement.textContent = `$${0..toLocaleString('es-CO')}`;
        checkoutButton.disabled = true;
        saveCart();
        return;
    }

    checkoutButton.disabled = false;

    cart.forEach((item, index) => {
        const listItem = document.createElement('li');
        listItem.classList.add('cart-item');
        listItem.innerHTML = `
            <section class="item-info">
                <p class="item-name">${item.name}</p>
                <p>Precio Unitario: $${item.price.toLocaleString('es-CO')}</p>
            </section>
            <section class="item-quantity">
                <button class="btn-quantity" data-index="${index}" data-action="decrease">-</button>
                <p>${item.quantity}</p>
                <button class="btn-quantity" data-index="${index}" data-action="increase">+</button>
                <button class="btn-remove" data-index="${index}" data-action="remove">✖</button>
            </section>
        `;
        list.appendChild(listItem);
    });

    totalElement.textContent = `$${total.toLocaleString('es-CO')}`;
    saveCart();
}

/** Añade un producto al carrito. */
function addItemToCart(name, price) {
    const numericPrice = parseInt(price); 
    if (isNaN(numericPrice) || numericPrice <= 0) {
        console.error("Precio inválido para el artículo:", name, price);
        return;
    }

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price: numericPrice, quantity: 1 });
    }
    
    renderCart();
}

/** Maneja las acciones de sumar, restar o eliminar. */
function handleCartAction(index, action) {
    if (index >= 0 && index < cart.length) {
        if (action === 'increase') {
            cart[index].quantity += 1;
        } else if (action === 'decrease') {
            cart[index].quantity -= 1;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        } else if (action === 'remove') {
            cart.splice(index, 1);
        }
    }
    renderCart();
}

/** Configura los Event Listeners para el menú y el carrito. (FUNCIÓN SOLICITADA) */
function setupCartLogic() {
    // 5.1 Listener para los botones "Añadir al Carrito" (MÉTODO ROBUSTO)
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 

            const card = e.target.closest('.item-card');
            const name = card.querySelector('h4').textContent.trim();
            
            // Lógica CRÍTICA de extracción de precio: Elimina '$' y el separador de miles '.'
            const priceText = card.querySelector('p').textContent;
            const price = parseInt(priceText.replace('$', '').replace(/\./g, '').replace(/,/g, '').trim()); 
            
            if (!isNaN(price) && price > 0) {
                addItemToCart(name, price);
            } else {
                console.error("Error al extraer el precio:", priceText);
                alert("Error interno: Precio no válido.");
            }
        });
    });

    // 5.2 Listener para botones de Cantidad y Eliminar (Delegación en el contenedor de la lista)
    const cartList = document.getElementById('cart-items-list');
    if (cartList) {
        cartList.addEventListener('click', (e) => {
            const target = e.target;
            // Solo procesa si es un botón de cantidad o remover
            if (target.classList.contains('btn-quantity') || target.classList.contains('btn-remove')) {
                const index = parseInt(target.getAttribute('data-index'));
                const action = target.getAttribute('data-action');
                handleCartAction(index, action);
            }
        });
    }

    // 5.3 Listener para el botón Finalizar Pedido (Abre el modal)
    const checkoutButton = document.getElementById('open-checkout-modal');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', openCheckoutModal);
    }
    
    // 5.4 Renderiza el carrito al cargar la página
    renderCart();
}


// =========================================================
// 6. LÓGICA DEL FORMULARIO DE PEDIDO (CHECKOUT)
// =========================================================

// Variables del formulario declaradas aquí, pero la referencia se asigna en setupFormLogic
let modal, form, addressInput, pickupOption, deliveryOption, addressFieldset;

/** Muestra el modal del formulario. */
function openCheckoutModal() {
    if (cart.length === 0) {
        alert(translations[lang]?.errorMessage || "El carrito está vacío. Por favor, agrega productos para continuar.");
        return;
    }
    modal.classList.remove('modal-hidden');
    form.reset(); 
    addressInput.required = false;
    addressInput.disabled = true;
    addressFieldset.style.display = 'none';
}

/** Cierra el modal del formulario. */
function closeCheckoutModal() {
    modal.classList.add('modal-hidden');
}

/** Maneja el cambio en las opciones de entrega. */
function handleDeliveryChange() {
    const isDelivery = deliveryOption.checked;
    addressInput.required = isDelivery;
    addressInput.disabled = !isDelivery;
    addressFieldset.style.display = isDelivery ? 'block' : 'none';
}

/** Genera el mensaje de pedido y redirige a WhatsApp. */
function openWhatsApp(message) {
    const phoneNumber = '573234682588'; // Número de WhatsApp del negocio
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappLink, '_blank');
}


/** Procesa la información del formulario al enviar. */
function processOrder(e) {
    e.preventDefault();

    const formData = new FormData(form);
    const orderDetails = {};
    for (const [key, value] of formData.entries()) {
        orderDetails[key] = value;
    }

    const total = document.getElementById('cart-total').textContent; 
    const isFrequent = orderDetails['frequent-client'] ? 'Sí' : 'No';
    const deliveryType = orderDetails['delivery-option'] === 'pickup' 
        ? (translations[lang]?.optionPickup || 'Recoger en Tienda') 
        : (translations[lang]?.optionDelivery || 'Domicilio');

    // CONSTRUCCIÓN DEL MENSAJE DE WHATSAPP 📝
    let whatsappMessage = `*🐱 Nuevo Pedido - Speedy Cat Cafe 🚀*\n\n`;
    whatsappMessage += `*Cliente:* ${orderDetails['user-name']}\n`;
    whatsappMessage += `*Contacto:* ${orderDetails['user-phone']}\n`;
    whatsappMessage += `*Cliente Frecuente:* ${isFrequent}\n`;
    whatsappMessage += `*Entrega:* ${deliveryType}\n`;

    if (orderDetails['delivery-option'] === 'delivery') {
        whatsappMessage += `*Dirección:* ${orderDetails['address']}\n`;
    }
    
    whatsappMessage += `*Pago:* ${orderDetails['payment-method']}\n`;
    whatsappMessage += `\n*Detalle del Pedido:*\n`;
    
    // Lista de productos
    cart.forEach(item => {
        whatsappMessage += `- ${item.quantity}x ${item.name} ($${(item.price * item.quantity).toLocaleString('es-CO')})\n`;
    });

    whatsappMessage += `\n*Total a Pagar:* ${total}\n`;
    whatsappMessage += `\n¡Gracias por tu pedido!`;

    // Notificar al usuario (alerta)
    let successMsg = (translations[lang]?.successMessage || '¡Gracias, {name}! Tu pedido se ha confirmado. Ahora serás redirigido a WhatsApp para finalizar la transacción.');
    successMsg = successMsg.replace('{name}', orderDetails['user-name']);
    alert(successMsg);

    // Abrir WhatsApp y limpiar el carrito
    openWhatsApp(whatsappMessage);

    // Limpia y renderiza el carrito
    cart = []; 
    renderCart();
    closeCheckoutModal();
}

/** Configura los Event Listeners para el formulario de pedido. */
function setupFormLogic() {
    // Asignación de referencias de elementos del formulario (¡IMPORTANTE!)
    modal = document.getElementById('order-form-modal');
    form = document.getElementById('checkout-form');
    addressInput = document.getElementById('address');
    pickupOption = document.getElementById('option-pickup');
    deliveryOption = document.getElementById('option-delivery');
    addressFieldset = document.getElementById('delivery-address-fieldset');

    if (modal) {
        document.querySelector('.btn-close-modal').addEventListener('click', closeCheckoutModal);

        pickupOption.addEventListener('change', handleDeliveryChange);
        deliveryOption.addEventListener('change', handleDeliveryChange);
        
        form.addEventListener('submit', processOrder);
    }
}


// =========================================================
// 7. INICIALIZACIÓN GLOBAL
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    // 7.1. Configuración de Tema
    setupThemeToggle(); 

    // 7.2. Configuración de Idioma
    const langSelector = document.getElementById('language-selector');
    const initialLang = localStorage.getItem('language') || 'es';

    if (langSelector) {
        langSelector.value = initialLang;
        langSelector.addEventListener('change', (e) => {
            setLanguage(e.target.value);
            renderCart();
        });
    }
    setLanguage(initialLang);

    // 7.3. Configuración de Filtros, Carrito y Formulario (Llamadas principales)
    if (document.getElementById('page-menu')) {
        setupMenuFilters(); 
        setupCartLogic();  // <--- ¡Aquí se llama la función corregida!
        setupFormLogic();
    }
});