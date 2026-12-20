import { API_URL } from '../lib/api';

const REVIEWS_API = `${API_URL}/reviews`;

function getHeaders(token, includeJson = false) {
    return {
        ...(includeJson && {
            'Content-Type': 'application/json',
        }),
        Authorization: `Bearer ${token}`,
    };
}

// GET: Mengambil semua review
export async function getReviews(token) {
    const response = await fetch(REVIEWS_API, {
        headers: getHeaders(token),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Gagal mengambil daftar review.');
    }

    return data;
}

// POST: Menambahkan review
export async function createReview(reviewData, token) {
    const response = await fetch(REVIEWS_API, {
        method: 'POST',
        headers: getHeaders(token, true),
        body: JSON.stringify(reviewData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Gagal menambahkan review.',
        );
    }

    return data;
}

// PATCH: Mengubah review
export async function updateReview(id, reviewData, token) {
    const response = await fetch(`${REVIEWS_API}/${id}`, {
        method: 'PATCH',
        headers: getHeaders(token, true),
        body: JSON.stringify(reviewData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Gagal memperbarui review.',
        );
    }

    return data;
}

// DELETE: Menghapus review
export async function deleteReview(id, token) {
    const response = await fetch(`${REVIEWS_API}/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Gagal menghapus review.');
    }

    return data;
}