const token = localStorage.getItem('token');
const name = localStorage.getItem('name');
if (!token) window.location.href = 'login.html';

document.getElementById('providerName').textContent = name;

async function loadBookings() {
    const res = await fetch('http://localhost:5000/api/dashboard/provider', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const bookings = await res.json();
    const tbody = document.querySelector('#providerBookings tbody');
    tbody.innerHTML = '';

    bookings.forEach(b => {
        tbody.innerHTML += `
        <tr>
            <td>${b.customer_name}</td>
            <td>${b.service_name}</td>
            <td>${b.booking_date}</td>
            <td>${b.booking_time}</td>
            <td>${b.status}</td>
            <td>
                ${b.status === 'pending' ? `<button onclick="updateStatus(${b.id}, 'confirmed')">Confirm</button>` : ''}
                ${b.status !== 'completed' ? `<button onclick="updateStatus(${b.id}, 'completed')">Complete</button>` : ''}
            </td>
        </tr>`;
    });
}

// Update booking status
async function updateStatus(bookingId, status) {
    await fetch(`http://localhost:5000/api/bookings/${bookingId}/status`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
    });
    loadBookings();
}

loadBookings();
