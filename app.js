// Neon Shop - Products Website JavaScript

// Sample Products Data
const products = [
    {
        id: 1,
        name: "Gaming Laptop Pro",
        price: 1299,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 199,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Smart Watch Ultra",
        price: 399,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "4K Webcam",
        price: 149,
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        price: 129,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Gaming Mouse RGB",
        price: 79,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Portable SSD 1TB",
        price: 159,
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Wireless Charger",
        price: 49,
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        price: 89,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Tablet Pro 12\"",
        price: 799,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop"
    },
    {
        id: 11,
        name: "USB-C Hub",
        price: 59,
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Action Camera 4K",
        price: 299,
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'index':
            loadProducts();
            break;
        case 'cart':
            loadCart();
            break;
        case 'checkout':
            loadCheckout();
            break;
    }
    
    updateCartCount();
    setupEventListeners();
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('checkout.html')) return 'checkout';
    return 'index';
}

// Products functionality
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price}</p>
        <button class="add-to-cart-button" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    return card;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showCartModal();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function showCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Setup modal buttons
        const continueBtn = document.getElementById('continue-shopping');
        const viewCartBtn = document.getElementById('view-cart');
        
        if (continueBtn) {
            continueBtn.onclick = function() {
                modal.style.display = 'none';
            };
        }
        
        if (viewCartBtn) {
            viewCartBtn.onclick = function() {
                window.location.href = 'cart.html';
            };
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        };
    }
}

// Cart page functionality
function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartDiv = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        if (emptyCartDiv) emptyCartDiv.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        if (cartItemsContainer) cartItemsContainer.innerHTML = '';
        return;
    }
    
    if (emptyCartDiv) emptyCartDiv.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';
    
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    updateCartSummary();
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h3 class="cart-item-name">${item.name}</h3>
            <p class="cart-item-price">$${item.price}</p>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="setQuantity(${item.id}, this.value)">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `;
    return cartItem;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            loadCart();
            updateCartCount();
        }
    }
}

function setQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(quantity) || 1);
        saveCart();
        loadCart();
        updateCartCount();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    loadCart();
    updateCartCount();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${subtotal.toFixed(2)}`;
}

// Checkout functionality
function loadCheckout() {
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    const orderItemsContainer = document.getElementById('order-items');
    const orderTotalElement = document.getElementById('order-total');
    
    if (orderItemsContainer) {
        orderItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const orderItem = createOrderItem(item);
            orderItemsContainer.appendChild(orderItem);
        });
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (orderTotalElement) {
        orderTotalElement.textContent = `$${total.toFixed(2)}`;
    }
}

function createOrderItem(item) {
    const orderItem = document.createElement('div');
    orderItem.className = 'order-item';
    orderItem.innerHTML = `
        <div class="order-item-name">${item.name} x${item.quantity}</div>
        <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
    `;
    return orderItem;
}

function setupEventListeners() {
    // Checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    // Checkout button from cart
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
}

function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const customerData = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        notes: formData.get('notes') || ''
    };
    
    const orderData = {
        id: Date.now().toString(),
        customer: customerData,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toLocaleDateString(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    };
    
    // Save order to localStorage for admin to access
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Show success modal and redirect to WhatsApp
    showSuccessModal(orderData);
}

function showSuccessModal(orderData) {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Prepare WhatsApp message
        let message = `🛍️ *New Order from Neon Shop*\n\n`;
        message += `📋 *Order ID:* ${orderData.id}\n`;
        message += `📅 *Date:* ${orderData.date}\n\n`;
        message += `👤 *Customer Details:*\n`;
        message += `Name: ${orderData.customer.name}\n`;
        message += `Phone: ${orderData.customer.phone}\n`;
        message += `Address: ${orderData.customer.address}\n\n`;
        
        if (orderData.customer.notes) {
            message += `📝 *Notes:* ${orderData.customer.notes}\n\n`;
        }
        
        message += `🛒 *Order Items:*\n`;
        orderData.items.forEach(item => {
            message += `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
        });
        
        message += `\n💰 *Total: $${orderData.total.toFixed(2)}*\n\n`;
        message += `Thank you for choosing Neon Shop! ✨`;
        
        const whatsappUrl = `https://wa.me/201066883114?text=${encodeURIComponent(message)}`;
        
        // Setup modal close button
        const closeBtn = document.getElementById('close-modal');
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = 'none';
                // Redirect to WhatsApp
                window.open(whatsappUrl, '_blank');
                // Redirect to home
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            };
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target === modal) {
                closeBtn.click();
            }
        };
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Export functions for global access
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.setQuantity = setQuantity;
window.removeFromCart = removeFromCart;
