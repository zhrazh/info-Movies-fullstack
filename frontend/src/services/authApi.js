import { API_URL } from '../lib/api';

const AUTH_API = `${API_URL}/auth`;

// REGISTER
export async function registerUser(userData) {
    const response = await fetch(`${AUTH_API}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Registrasi gagal.',
        );
    }

    return data;
}

// LOGIN
export async function loginUser(credentials) {
    const response = await fetch(`${AUTH_API}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Login gagal.',
        );
    }

    return data;
}