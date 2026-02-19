const API_URL = "http://localhost:5000/api/auth/register";

document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (!name || !email || !password || !role) {
        alert("Please fill in all fields");
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password, role })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Registration failed");
            return;
        }

        // Save token
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        // Redirect by role
        if (data.role === "customer") {
            window.location.href = "dashboard-customer.html";
        } else if (data.role === "provider") {
            window.location.href = "dashboard-provider.html";
        } else if (data.role === "admin") {
            window.location.href = "dashboard-admin.html";
        }

    } catch (error) {
        console.error(error);
        alert("Server error. Please try again.");
    }
});
