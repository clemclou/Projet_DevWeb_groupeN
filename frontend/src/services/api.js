
const API_URL = "http://localhost:5000/api";

export async function apiRequest(
    endpoint,
    method = "GET",
    body = null
) {

    const token = sessionStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        method: method,
        headers: headers,
        body: body !== null
            ? JSON.stringify(body)
            : undefined
    });

    const data = await response.json();

    if (!response.ok) {

        if (response.status === 401 && token) {
            sessionStorage.removeItem("token");
            window.dispatchEvent(new Event("auth-expired"));
        }

        throw new Error(data.message || "Une erreur est survenue.");
    }

    return data;
}
