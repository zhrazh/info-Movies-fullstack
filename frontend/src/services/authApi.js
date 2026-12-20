const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth`;

// REGISTER
export async function registerUser(userData) {
    const response = await fetch(`${API_URL}/register`, {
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
    const response = await fetch(`${API_URL}/login`, {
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