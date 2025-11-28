/**
 * Authentication Logic
 */

function register(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (password.length < 6) {
        showSnackbar("Password must be at least 6 characters long.");
        return;
    }

    if (password !== confirmPassword) {
        showSnackbar("Passwords do not match.");
        return;
    }

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        showSnackbar("Email already exists.");
        return;
    }

    // Create User
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    saveUser(newUser);
    showSnackbar("Registration successful! Redirecting to login...");

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

function login(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Admin Check (Hardcoded as per requirements, but also check if registered as admin if needed, 
    // but requirement says simple admin: admin@gmail.com / admin123)
    if (email === 'admin@gmail.com' && password === 'admin123') {
        setCurrentUser(email);
        showSnackbar("Admin Login successful!");
        setTimeout(() => {
            window.location.href = 'shop.html'; // Redirect admin to shop or product list
        }, 1000);
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        setCurrentUser(email);
        showSnackbar("Login successful!");
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showSnackbar("Invalid credentials.");
    }
}
