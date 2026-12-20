const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/ai`;

// Meminta rekomendasi prioritas dari backend AI
export async function suggestPriority(task, accessToken) {
    const response = await fetch(
        `${API_URL}/suggest-priority`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                title: task.title,
                description: task.description,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Gagal mendapatkan rekomendasi AI.'
        );
    }

    return data;
}