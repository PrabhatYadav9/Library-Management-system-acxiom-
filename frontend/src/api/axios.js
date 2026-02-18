import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Or from context
        if (token) {
            config.headers.Authorization = `Basic ${token}`; // Using Basic for simplicity or Bearer if JWT
            // Wait, Django default auth uses Session or Basic.
            // If I stick to Basic Auth for APIs (stateless), I need to send credentials.
            // Or use Session Auth (cookies).
            // Usually with DRF + React, TokenAuthentication (Token ...) or JWT (Bearer ...) is best.
            // I didn't set up TokenAuth. I'll use simple Basic Auth for now or assume Session.
            // But Session requires SameSite cookies and CSRF.
            // Let's assume I might implement Token Auth later or just use Basic with encoded username:password.
            // Actually, for a real project, use djangorestframework-simplejwt.
            // BUT, for now, I'll just use Basic Auth where I store keys in valid format if needed.
            // Or maybe just Session.

            // Let's stick to what I have: I have LoginView using `login(request, user)` -> Session Auth.
            // So I need to handle CSRF token.
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
