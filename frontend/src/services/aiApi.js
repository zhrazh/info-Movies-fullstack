import { API_URL } from '../lib/api';

const AI_API = `${API_URL}/ai`;

// Meminta rekomendasi prioritas dari backend AI
export async function suggestPriority(task, accessToken) {
    const response = await fetch(
        `${AI_API}/suggest-priority`,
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