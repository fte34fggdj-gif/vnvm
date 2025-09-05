// Neon Shop - Admin Website JavaScript

// Admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: '1234'
};

// Global variables
let isLoggedIn = false;
let currentOrderId = null;
let currentProductId = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
});

function initializeAdmin() {
    setupEventListeners();
    checkLoginStatus();
}

function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // Refresh data button
    const refreshBtn = document.getElementById('refresh-data');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadDashboardData);
    }
    
    // Order filter
    const orderFilter = document.getElementById('order-filter');
    if (orderFilter) {
        orderFilter.addEventListener('change', filterOrders);
    }
    
    // Export orders button
    const exportBtn = document.getElementById('export-orders');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportOrders);
    }
    
    // Add product button
    const addProductBtn = document.getElementById('add-product');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => openProductModal());
    }
    
    // Product form
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSave);
    }
    
    // Save product button
    const saveProductBtn = document.getElementById('save-product');
    if (saveProductBtn) {
        saveProductBtn.addEventListener('click', handleProductSave);
    }
    
    // Settings buttons
    const saveWhatsAppBtn = document.getElementById('save-whatsapp');
    if (saveWhatsAppBtn) {
        saveWhatsAppBtn.addEventListener('click', saveWhatsAppNumber);
    }
    
    const saveShopInfoBtn = document.getElementById('save-shop-info');
    if (saveShopInfoBtn) {
        saveShopInfoBtn.addEventListener('click', saveShopInfo);
    }
    
    // Modal buttons
    const sendWhatsAppBtn = document.getElementById('send-whatsapp');
    if (sendWhatsAppBtn) {
        sendWhatsAppBtn.addEventListener('click', sendOrderToWhatsApp);
    }
    
    const markProcessedBtn = document.getElementById('mark-processed');
    if (markProcessedBtn) {
        markProcessedBtn.addEventListener('click', markOrderProcessed);
    }
}

function checkLoginStatus() {
    // Check if already logged in (simple session check)
    const sessionLogin = sessionStorage.getItem('adminLoggedIn');
    if (sessionLogin === 'true') {
        showDashboard();
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isLoggedIn = true;
        sessionStorage.setItem('adminLoggedIn', 'true');
        showDashboard();
        loadDashboardData();
    } else {
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Invalid username or password';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    }
}

function showDashboard() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
    document.getElementById('nav-links').style.display = 'flex';
    isLoggedIn = true;
    loadSettings();
}

function logout() {
    isLoggedIn = false;
    sessionStorage.removeItem('adminLoggedIn');
    document.getElementById('login-section').style.display = 'block';
    document.getElementById('dashboard-section').style.display = 'none';
    document.getElementById('nav-links').style.display = 'none';
    
    // Clear form
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('login-error').style.display = 'none';
}

function loadDashboardData() {
    if (!isLoggedIn) return;
    
    // Load orders from localStorage (shared with products website)
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const products = JSON.parse(localStorage.getItem('products')) || getDefaultProducts();
    
    console.log('Admin: Loading orders:', orders);
    console.log('Admin: Loading products:', products);
    
    updateDashboardStats(orders);
    displayOrders(orders);
    displayProducts(products);
}

function getDefaultProducts() {
    // Default products that match the products website
    return [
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
}

function updateDashboardStats(orders) {
    const totalOrders = orders.length;
    const today = new Date().toLocaleDateString();
    const todayOrders = orders.filter(order => order.date === today).length;
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('today-orders').textContent = todayOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('total-sales').textContent = `$${totalSales.toFixed(2)}`;
}

function displayOrders(orders) {
    const tbody = document.getElementById('orders-tbody');
    const noOrdersDiv = document.getElementById('no-orders');
    
    if (orders.length === 0) {
        tbody.innerHTML = '';
        noOrdersDiv.style.display = 'block';
        return;
    }
    
    noOrdersDiv.style.display = 'none';
    tbody.innerHTML = '';
    
    // Sort orders by timestamp (newest first)
    orders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        const itemsText = order.items.map(item => `${item.name} (${item.quantity})`).join(', ');
        const shortItems = itemsText.length > 50 ? itemsText.substring(0, 50) + '...' : itemsText;
        
        row.innerHTML = `
            <td>#${order.id.slice(-6)}</td>
            <td>${order.customer.name}</td>
            <td>${order.customer.phone}</td>
            <td title="${itemsText}">${shortItems}</td>
            <td>$${order.total.toFixed(2)}</td>
            <td>${order.date}</td>
            <td><span class="status-badge status-${order.status || 'pending'}">${order.status || 'pending'}</span></td>
            <td>
                <div class="table-actions">
                    <button class="table-button view" onclick="viewOrder('${order.id}')">View</button>
                    <button class="table-button whatsapp" onclick="sendToWhatsApp('${order.id}')">WhatsApp</button>
                    ${order.status !== 'processed' ? `<button class="table-button process" onclick="processOrder('${order.id}')">Process</button>` : ''}
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    const noProductsDiv = document.getElementById('no-products');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '';
        noProductsDiv.style.display = 'block';
        return;
    }
    
    noProductsDiv.style.display = 'none';
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-admin-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-admin-image">
            <h3 class="product-admin-name">${product.name}</h3>
            <p class="product-admin-price">$${product.price}</p>
            <div class="product-admin-actions">
                <button class="table-button edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="table-button delete" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function filterOrders() {
    const filter = document.getElementById('order-filter').value;
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    let filteredOrders = orders;
    if (filter !== 'all') {
        filteredOrders = orders.filter(order => (order.status || 'pending') === filter);
    }
    
    displayOrders(filteredOrders);
}

function exportOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    if (orders.length === 0) {
        alert('No orders to export');
        return;
    }
    
    const dataStr = JSON.stringify(orders, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `neon-shop-orders-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

function viewOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        alert('Order not found');
        return;
    }
    
    currentOrderId = orderId;
    
    const orderDetails = document.getElementById('order-details');
    orderDetails.innerHTML = `
        <div class="order-info">
            <div class="info-section">
                <h4>Order Information</h4>
                <div class="info-item">
                    <span class="info-label">Order ID:</span>
                    <span class="info-value">#${order.id.slice(-6)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Date:</span>
                    <span class="info-value">${order.date}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Status:</span>
                    <span class="info-value status-badge status-${order.status || 'pending'}">${order.status || 'pending'}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Total:</span>
                    <span class="info-value">$${order.total.toFixed(2)}</span>
                </div>
            </div>
            
            <div class="info-section">
                <h4>Customer Information</h4>
                <div class="info-item">
                    <span class="info-label">Name:</span>
                    <span class="info-value">${order.customer.name}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Phone:</span>
                    <span class="info-value">${order.customer.phone}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Address:</span>
                    <span class="info-value">${order.customer.address}</span>
                </div>
                ${order.customer.notes ? `
                <div class="info-item">
                    <span class="info-label">Notes:</span>
                    <span class="info-value">${order.customer.notes}</span>
                </div>
                ` : ''}
            </div>
        </div>
        
        <div class="info-section">
            <h4>Order Items</h4>
            <div class="order-items-list">
                ${order.items.map(item => `
                    <div class="order-item-detail">
                        <div>
                            <div class="order-item-name">${item.name}</div>
                            <div class="order-item-qty">Quantity: ${item.quantity}</div>
                        </div>
                        <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="order-total-section">
                <div class="order-total">Total: $${order.total.toFixed(2)}</div>
            </div>
        </div>
    `;
    
    openModal('order-modal');
}

function sendToWhatsApp(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        alert('Order not found');
        return;
    }
    
    let message = `🛍️ *New Order from Neon Shop*\n\n`;
    message += `📋 *Order ID:* #${order.id.slice(-6)}\n`;
    message += `📅 *Date:* ${order.date}\n\n`;
    message += `👤 *Customer Details:*\n`;
    message += `Name: ${order.customer.name}\n`;
    message += `Phone: ${order.customer.phone}\n`;
    message += `Address: ${order.customer.address}\n\n`;
    
    if (order.customer.notes) {
        message += `📝 *Notes:* ${order.customer.notes}\n\n`;
    }
    
    message += `🛒 *Order Items:*\n`;
    order.items.forEach(item => {
        message += `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    message += `\n💰 *Total: $${order.total.toFixed(2)}*\n\n`;
    message += `Thank you for choosing Neon Shop! ✨`;
    
    const whatsappUrl = `https://wa.me/201066883114?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function processOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
        alert('Order not found');
        return;
    }
    
    orders[orderIndex].status = 'processed';
    localStorage.setItem('orders', JSON.stringify(orders));
    
    loadDashboardData();
    alert('Order marked as processed');
}

function sendOrderToWhatsApp() {
    if (currentOrderId) {
        sendToWhatsApp(currentOrderId);
        closeModal('order-modal');
    }
}

function markOrderProcessed() {
    if (currentOrderId) {
        processOrder(currentOrderId);
        closeModal('order-modal');
    }
}

// Product Management Functions
function openProductModal(productId = null) {
    currentProductId = productId;
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('product-modal-title');
    const form = document.getElementById('product-form');
    
    if (productId) {
        // Edit mode
        title.textContent = 'Edit Product';
        const products = JSON.parse(localStorage.getItem('products')) || getDefaultProducts();
        const product = products.find(p => p.id === productId);
        
        if (product) {
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-image').value = product.image;
        }
    } else {
        // Add mode
        title.textContent = 'Add Product';
        form.reset();
    }
    
    openModal('product-modal');
}

function handleProductSave(e) {
    if (e) e.preventDefault();
    
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;
    
    if (!name || !price || !image) {
        alert('Please fill all fields');
        return;
    }
    
    let products = JSON.parse(localStorage.getItem('products')) || getDefaultProducts();
    
    if (currentProductId) {
        // Edit existing product
        const productIndex = products.findIndex(p => p.id === currentProductId);
        if (productIndex !== -1) {
            products[productIndex] = {
                ...products[productIndex],
                name,
                price,
                image
            };
        }
    } else {
        // Add new product
        const newId = Math.max(...products.map(p => p.id), 0) + 1;
        products.push({
            id: newId,
            name,
            price,
            image
        });
    }
    
    localStorage.setItem('products', JSON.stringify(products));
    loadDashboardData();
    closeModal('product-modal');
    
    alert(currentProductId ? 'Product updated successfully' : 'Product added successfully');
}

function editProduct(productId) {
    openProductModal(productId);
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    let products = JSON.parse(localStorage.getItem('products')) || getDefaultProducts();
    products = products.filter(p => p.id !== productId);
    localStorage.setItem('products', JSON.stringify(products));
    
    loadDashboardData();
    alert('Product deleted successfully');
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Reset current IDs
    if (modalId === 'order-modal') {
        currentOrderId = null;
    } else if (modalId === 'product-modal') {
        currentProductId = null;
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
};

// Export functions for global access
window.viewOrder = viewOrder;
window.sendToWhatsApp = sendToWhatsApp;
window.processOrder = processOrder;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.closeModal = closeModal;
