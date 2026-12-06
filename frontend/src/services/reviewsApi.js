const API_URL = 'http://localhost:3000/reviews';

// GET: Mengambil semua review
export async function getReviews() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Gagal mengambil daftar review.');
    }

    return response.json();
}

// POST: Menambahkan review
export async function createReview(reviewData) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Gagal menambahkan review.'
        );
    }

    return data;
}

// PATCH: Mengubah review
export async function updateReview(id, reviewData) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Gagal memperbarui review.'
        );
    }

    return data;
}

// DELETE: Menghapus review
export async function deleteReview(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Gagal menghapus review.'
        );
    }

    return data;
}