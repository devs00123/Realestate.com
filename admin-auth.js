// Initialize admin credentials if not exists
function initializeAdminCredentials() {
    const adminCredentials = localStorage.getItem('adminCredentials');
    if (!adminCredentials) {
        const defaultCredentials = {
            username: 'admin',
            password: 'admin123'
        };
        localStorage.setItem('adminCredentials', JSON.stringify(defaultCredentials));
    }
}

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        window.location.href = 'admin-dashboard.html';
    }
}

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminCredentials();
    checkAuth();

    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        const savedCredentials = JSON.parse(localStorage.getItem('adminCredentials'));

        if (username === savedCredentials.username && password === savedCredentials.password) {
            // Set session
            sessionStorage.setItem('adminLoggedIn', 'true');
            // Redirect to dashboard
            window.location.href = 'admin-dashboard.html';
        } else {
            errorMessage.textContent = 'Invalid username or password!';
            setTimeout(() => {
                errorMessage.textContent = '';
            }, 3000);
        }
    });
});

