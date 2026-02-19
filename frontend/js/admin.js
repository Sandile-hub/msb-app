const API_URL = 'http://localhost:5000/api/admin';
const token = localStorage.getItem('token');

async function loadBusinesses() {
    if (localStorage.getItem('role') !== 'admin') return;

    const res = await fetch(`${API_URL}/businesses`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const businesses = await res.json();

    const dashboardContent = document.getElementById('dashboardContent');
    const table = document.createElement('table');
    table.border = 1;
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Business Name</th>
                <th>Service Type</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            ${businesses.map(b => `
                <tr>
                    <td>${b.business_id}</td>
                    <td>${b.business_name}</td>
                    <td>${b.service_type}</td>
                    <td id="status-${b.business_id}">${b.status}</td>
                    <td>
                        <button onclick="updateStatus(${b.business_id}, 'active')">Approve</button>
                        <button onclick="updateStatus(${b.business_id}, 'blocked')">Block</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
    dashboardContent.appendChild(table);
}

async function updateStatus(id, status) {
    const res = await fetch(`${API_URL}/businesses/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
    });
    const data = await res.json();
    alert(data.message);
    document.getElementById(`status-${id}`).innerText = status;
}

window.addEventListener('DOMContentLoaded', loadBusinesses);
