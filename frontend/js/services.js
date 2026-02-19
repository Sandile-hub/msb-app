const API_URL = 'http://localhost:5000/api/services';
const serviceList = document.getElementById('serviceList');

async function loadServices() {
    const res = await fetch(API_URL);
    const data = await res.json();

    serviceList.innerHTML = '';
    data.forEach(service => {
        const li = document.createElement('li');
        li.innerHTML = `${service.service_name} - R${service.price} - ${service.business_name} <a href="booking.html?service_id=${service.service_id}">Book Now</a>`;
        serviceList.appendChild(li);
    });
}

loadServices();
