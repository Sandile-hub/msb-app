const token = localStorage.getItem('token');
const name = localStorage.getItem('name');
if (!token) window.location.href = 'login.html';

document.getElementById('customerName').textContent = name;

// Load services
async function loadServices() {
    const res = await fetch('http://localhost:5000/api/bookings/services');
    const services = await res.json();
    const select = document.getElementById('serviceList');
    select.innerHTML = '<option value="">Select Service</option>';
    const cardContainer = document.getElementById('serviceCards');
    cardContainer.innerHTML = '';

    services.forEach(s => {
        select.innerHTML += `<option value="${s.service_id}">${s.service_name} - $${s.price}</option>`;

        cardContainer.innerHTML += `
        <div class="card">
            <h4>${s.service_name}</h4>
            <p>Price: $${s.price}</p>
            <p>Duration: ${s.duration} min</p>
        </div>`;
    });
}

async function bookService() {
    const serviceList = document.getElementById("serviceList");
    const bookingDate = document.getElementById("bookingDate").value;
    const bookingTime = document.getElementById("bookingTime").value;

    const service_id = serviceList.value;

    if (!service_id || !bookingDate || !bookingTime) {
        alert("Please select a service, date, and time");
        return;
    }

    try {
        const res = await fetch(`${API}/bookings`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                service_id,
                date: bookingDate,
                time: bookingTime
            })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Booking failed");
            return;
        }

        alert("✅ Booking successful!");
        loadMyBookings(); // refresh booking table

    } catch (err) {
        console.error(err);
        alert("Server error. Try again.");
    }
}


// Load bookings
async function loadBookings() {
    const res = await fetch('http://localhost:5000/api/bookings/my', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const bookings = await res.json();
    const tbody = document.querySelector('#myBookings tbody');
    tbody.innerHTML = '';
    bookings.forEach(b => {
        tbody.innerHTML += `
            <tr>
                <td>${b.service_name}</td>
                <td>${b.booking_date}</td>
                <td>${b.booking_time}</td>
                <td>${b.status}</td>
            </tr>`;
    });
}

// Booking form
document.getElementById('bookingForm').addEventListener('submit', async e => {
    e.preventDefault();
    const service_id = document.getElementById('serviceList').value;
    const booking_date = document.getElementById('bookingDate').value;
    const booking_time = document.getElementById('bookingTime').value;

    await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id, booking_date, booking_time })
    });

    loadBookings();
});

loadServices();
loadBookings();
