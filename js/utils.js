/**
 * Utility functions for LocalStorage and UI
 */

const STORAGE_KEYS = {
    USERS: 'users',
    PRODUCTS: 'products',
    CART: 'cart',
    LOGGED_IN_USER: 'loggedInUser'
};

// Initialize Data if empty
function initData() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify([]));
    }
    // Cart will be an object keyed by user email: { 'user@email.com': [ {productId, quantity} ] }
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify({}));
    }
}

// User Helpers
function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
    return localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER);
}

function setCurrentUser(email) {
    localStorage.setItem(STORAGE_KEYS.LOGGED_IN_USER, email);
}

function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER);
    window.location.href = 'login.html';
}

// Product Helpers
function getProducts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]');
}

function saveProduct(product) {
    const products = getProducts();
    products.push(product);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function updateProduct(updatedProduct) {
    let products = getProducts();
    products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function deleteProduct(productId) {
    let products = getProducts();
    products = products.filter(p => p.id !== productId);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

// UI Helpers
function showSnackbar(message) {
    let snackbar = document.getElementById("snackbar");
    if (!snackbar) {
        snackbar = document.createElement("div");
        snackbar.id = "snackbar";
        document.body.appendChild(snackbar);
    }
    snackbar.textContent = message;
    snackbar.className = "show";
    setTimeout(function () { snackbar.className = snackbar.className.replace("show", ""); }, 3000);
}

function renderNavbar() {
    const user = getCurrentUser();
    const isAdmin = user === 'admin@gmail.com';

    const navHtml = `
    <nav class="navbar navbar-expand-lg navbar-dark">
        <div class="container">
            <a class="navbar-brand" href="index.html">ShopOnline</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="shop.html">Shop</a></li>
                    ${user ? `
                        <li class="nav-item"><a class="nav-link" href="cart.html">Cart</a></li>
                        ${isAdmin ? `<li class="nav-item"><a class="nav-link" href="add-product.html">Add Product</a></li>` : ''}
                        <li class="nav-item"><a class="nav-link" href="#" onclick="logoutUser()">Logout (${user})</a></li>
                    ` : `
                        <li class="nav-item"><a class="nav-link" href="login.html">Login</a></li>
                        <li class="nav-item"><a class="nav-link" href="register.html">Register</a></li>
                    `}
                </ul>
            </div>
        </div>
    </nav>
    `;

    document.getElementById('navbar-container').innerHTML = navHtml;
}

// Initialize on load
initData();
