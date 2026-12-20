const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/tasks`;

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
    const response = await fetch(API_URL, {
        method: 'GET',
        headers: getHeaders(token),
    });

    return handleResponse(response);
}

// POST: Menyimpan task baru
export async function createTask(task, token) {
    const response = await fetch(API_URL, {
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
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
    });

    return handleResponse(response);
}