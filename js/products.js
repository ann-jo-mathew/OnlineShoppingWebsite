/**
 * Product Management Logic
 */

function renderShop() {
    const products = getProducts();
    const container = document.getElementById('product-list');
    const user = getCurrentUser();
    const isAdmin = user === 'admin@gmail.com';

    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><p>No products available.</p></div>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-md-4 mb-4';
        card.innerHTML = `
            <div class="card h-100">
                <img src="${product.image || 'https://via.placeholder.com/300'}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">Rs. ${product.price}</p>
                    <p class="card-text">${product.description}</p>
                    <div class="mt-auto">
                        <button onclick="addToCart(${product.id})" class="btn btn-primary w-100 mb-2">Add to Cart</button>
                        ${isAdmin ? `
                            <div class="d-flex gap-2">
                                <a href="edit-product.html?id=${product.id}" class="btn btn-warning flex-grow-1">Edit</a>
                                <button onclick="deleteProductHandler(${product.id})" class="btn btn-danger flex-grow-1">Delete</button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderFeaturedProducts() {
    const products = getProducts().slice(0, 3); // Get first 3 products
    const container = document.getElementById('featured-products');

    if (!container) return;

    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p class="text-center">No featured products available.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-md-4';
        card.innerHTML = `
            <div class="card h-100">
                <img src="${product.image || 'https://via.placeholder.com/300'}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">Rs. ${product.price}</p>
                    <div class="mt-auto">
                        <button onclick="addToCart(${product.id})" class="btn btn-primary w-100">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function addProduct(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value;
    const image = document.getElementById('image').value;

    const newProduct = {
        id: Date.now(),
        name,
        price,
        description,
        image
    };

    saveProduct(newProduct);
    showSnackbar("Product added successfully!");
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 1000);
}

function loadProductForEdit() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    const product = getProductById(id);
    if (!product) {
        alert("Product not found!");
        window.location.href = 'shop.html';
        return;
    }

    document.getElementById('productId').value = product.id;
    document.getElementById('name').value = product.name;
    document.getElementById('price').value = product.price;
    document.getElementById('description').value = product.description;
    document.getElementById('image').value = product.image;
}

function editProduct(event) {
    event.preventDefault();

    const id = parseInt(document.getElementById('productId').value);
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value;
    const image = document.getElementById('image').value;

    const updatedProduct = {
        id,
        name,
        price,
        description,
        image
    };

    updateProduct(updatedProduct);
    showSnackbar("Product updated successfully!");
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 1000);
}

function deleteProductHandler(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        deleteProduct(id);
        renderShop();
        showSnackbar("Product deleted.");
    }
}
