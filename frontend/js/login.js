const form = document.getElementById('loginForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message;
            msg.style.color = 'red';
            return;
        }

        // Save auth info
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('name', data.name);

        // Redirect
        window.location.href = 'dashboard.html';

    } catch (err) {
        msg.textContent = 'Server error';
        msg.style.color = 'red';
    }
});
const role = data.role; // from login response

if (role === 'customer') {
    window.location.href = 'dashboard-customer.html';
} else if (role === 'provider') {
    window.location.href = 'dashboard-provider.html';
} else if (role === 'admin') {
    window.location.href = 'dashboard-admin.html';
}
