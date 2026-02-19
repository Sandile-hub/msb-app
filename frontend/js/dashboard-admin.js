const token = localStorage.getItem('token');
const name = localStorage.getItem('name');
if (!token) window.location.href = 'login.html';
document.getElementById('adminName').textContent = name;

// Load all bookings
async function loadBookings() {
    const res = await fetch('http://localhost:5000/api/dashboard/admin', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const bookings = await res.json();
    const tbody = document.querySelector('#allBookings tbody');
    tbody.innerHTML = '';
    bookings.forEach(b => {
        tbody.innerHTML += `
        <tr>
            <td>${b.customer_name}</td>
            <td>${b.service_name}</td>
            <td>${b.booking_date}</td>
            <td>${b.booking_time}</td>
            <td>${b.status}</td>
        </tr>`;
    });
}

// Load all businesses
async function loadBusinesses() {
    const res = await fetch('http://localhost:5000/api/dashboard/businesses', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const businesses = await res.json();
    const container = document.getElementById('businessCards');
    container.innerHTML = '';

    businesses.forEach(b => {
        container.innerHTML += `
        <div class="card">
            <h4>${b.business_name}</h4>
            <p>Type: ${b.business_type}</p>
        </div>`;
    });
}

loadBookings();
loadBusinesses();
