# Online Shopping Website

A fully functional responsive web application for an online shopping site using Bootstrap 5, Material Design, and LocalStorage.

## Features

- **Authentication**: User Registration and Login with validation.
- **Product Management**: Admin can Add, Edit, and Delete products.
- **Shopping Cart**: Users can add items to cart, update quantities, and remove items.
- **Responsive Design**: Built with Bootstrap 5 and custom CSS for a Navy Blue theme.
- **Data Persistence**: Uses LocalStorage to save Users, Products, and Cart data.

## Pages

1.  **Home Page (`index.html`)**: Landing page with hero section and featured categories.
2.  **Shop Page (`shop.html`)**: Displays all products. Admin sees Edit/Delete buttons.
3.  **Cart Page (`cart.html`)**: Manage cart items.
4.  **Login (`login.html`)**: User login.
5.  **Register (`register.html`)**: User registration.
6.  **Add Product (`add-product.html`)**: Admin only page to add new products.
7.  **Edit Product (`edit-product.html`)**: Admin only page to edit existing products.

## Technologies Used

- **HTML5**: Structure.
- **CSS3**: Styling (Custom + Bootstrap 5).
- **JavaScript (ES6+)**: Logic and DOM manipulation.
- **Bootstrap 5**: Responsive layout and components.
- **Material Design**: UI aesthetics (Cards, Buttons, Shadows).
- **LocalStorage**: Client-side database.

## Setup & Usage

1.  Clone the repository or download the source code.
2.  Open `index.html` in your web browser.
3.  **Registration**: Create a new account.
4.  **Login**: Use your credentials to login.
    - **Admin Login**:
        - Email: `admin@gmail.com`
        - Password: `admin123`
5.  **Admin Features**: Login as admin to see "Add Product" in the navbar and Edit/Delete buttons on products.

## CRUD Operations

- **Create**: Register User, Add Product.
- **Read**: View Products, View Cart.
- **Update**: Edit Product, Update Cart Quantity.
- **Delete**: Delete Product, Remove from Cart.
