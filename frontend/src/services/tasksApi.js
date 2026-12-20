import { API_URL } from '../lib/api';

const TASKS_API = `${API_URL}/tasks`;

function getHeaders(token, includeJson = false) {
    return {
        ...(includeJson && {
            'Content-Type': 'application/json',
        }),
        Authorization: `Bearer ${token}`,
    };
}

async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Array.isArray(data.message)
                ? data.message.join(', ')
                : data.message || 'Terjadi kesalahan pada Task API.'
        );
    }

    return data;
}

// GET: Mengambil task pengguna
export async function getTasks(token) {
    const response = await fetch(TASKS_API, {
        method: 'GET',
        headers: getHeaders(token),
    });

    return handleResponse(response);
}

// POST: Menyimpan task baru
export async function createTask(task, token) {
    const response = await fetch(TASKS_API, {
        method: 'POST',
        headers: getHeaders(token, true),
        body: JSON.stringify({
            title: task.title,
            description: task.description,
            priority: task.priority,
            reason: task.reason,
        }),
    });

    return handleResponse(response);
}

// DELETE: Menghapus task
export async function deleteTask(id, token) {
    const response = await fetch(`${TASKS_API}/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
    });

    return handleResponse(response);
}