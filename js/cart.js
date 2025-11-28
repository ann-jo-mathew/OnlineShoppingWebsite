/**
 * Shopping Cart Logic
 */

function getCart() {
    const cartData = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '{}');
    const user = getCurrentUser();
    if (!user) return [];
    return cartData[user] || [];
}

function saveCart(cart) {
    const cartData = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '{}');
    const user = getCurrentUser();
    if (!user) return;
    cartData[user] = cart;
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartData));
}

function addToCart(productId) {
    const user = getCurrentUser();
    if (!user) {
        showSnackbar("Please login to add items to cart.");
        setTimeout(() => window.location.href = 'login.html', 1000);
        return;
    }

    let cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += 1;
        showSnackbar("Item quantity updated in cart!");
    } else {
        cart.push({ productId: productId, quantity: 1 });
        showSnackbar("Item added to cart!");
    }

    saveCart(cart);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.productId !== productId);
    saveCart(cart);
    renderCart();
    showSnackbar("Item removed from cart.");
}

function updateQuantity(productId, change) {
    let cart = getCart();
    const item = cart.find(item => item.productId === productId);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart(cart);
        renderCart();
    }
}

function renderCart() {
    const cart = getCart();
    const container = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');

    if (!container) return; // Not on cart page

    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<tr><td colspan="5" class="text-center">Your cart is empty.</td></tr>';
        totalElement.textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const product = getProductById(item.productId);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${product.image || 'https://via.placeholder.com/50'}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 10px;">
                        <span>${product.name}</span>
                    </div>
                </td>
                <td>Rs. ${product.price}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <button class="btn btn-sm btn-secondary me-2" onclick="updateQuantity(${product.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn btn-sm btn-secondary ms-2" onclick="updateQuantity(${product.id}, 1)">+</button>
                    </div>
                </td>
                <td>Rs. ${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${product.id})">
                        <span class="material-icons" style="font-size: 18px;">delete</span>
                    </button>
                </td>
            `;
            container.appendChild(row);
        }
    });

    totalElement.textContent = total.toFixed(2);
}
