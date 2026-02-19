const API_URL = 'http://localhost:5000/api/bookings';
const token = localStorage.getItem('token');
const urlParams = new URLSearchParams(window.location.search);
const service_id = urlParams.get('service_id');

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const booking_date = document.getElementById('booking_date').value;
    const booking_time = document.getElementById('booking_time').value;

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ service_id, booking_date, booking_time })
    });

    const data = await res.json();
    alert(data.message || data.error);
});
