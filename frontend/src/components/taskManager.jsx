
import { useEffect, useState } from 'react';

import { suggestPriority } from '../services/aiApi';

import {
    getTasks,
    createTask,
    deleteTask,
} from '../services/tasksApi';

function TaskManager({ accessToken }) {
    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [reason, setReason] = useState('');

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loadingTasks, setLoadingTasks] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState('');

    // READ: Mengambil task dari PostgreSQL
    useEffect(() => {
        let active = true;

        async function loadTasks() {
            if (!accessToken) {
                setTasks([]);
                setLoadingTasks(false);
                return;
            }

            setLoadingTasks(true);
            setError('');

            try {
                const data = await getTasks(accessToken);

                if (active) {
                    setTasks(data);
                }
            } catch (err) {
                if (active) {
                    setError(err.message);
                }
            } finally {
                if (active) {
                    setLoadingTasks(false);
                }
            }
        }

        loadTasks();

        return () => {
            active = false;
        };
    }, [accessToken]);

    // AI: Meminta rekomendasi prioritas
    async function handleSuggest() {
        if (title.trim().length < 3) {
            setError('Judul task minimal 3 karakter.');
            return;
        }

        setLoading(true);
        setError('');
        setReason('');

        try {
            const result = await suggestPriority(
                {
                    title: title.trim(),
                    description: description.trim(),
                },
                accessToken
            );

            setPriority(result.priority);
            setReason(result.reason);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // CREATE: Menyimpan task setelah konfirmasi pengguna
    async function handleAddTask(event) {
        event.preventDefault();

        if (title.trim().length < 3) {
            setError('Judul task minimal 3 karakter.');
            return;
        }

        setSaving(true);
        setError('');

        try {
            const newTask = await createTask(
                {
                    title: title.trim(),
                    description: description.trim(),
                    priority,
                    reason,
                },
                accessToken
            );

            setTasks(previous => [
                newTask,
                ...previous,
            ]);

            setTitle('');
            setDescription('');
            setPriority('medium');
            setReason('');
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    // DELETE: Menghapus task dari PostgreSQL
    async function handleDeleteTask(id) {
        setDeletingId(id);
        setError('');

        try {
            await deleteTask(id, accessToken);

            setTasks(previous =>
                previous.filter(task => task.id !== id)
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section className="task-manager dashboard-section">

            <div className="task-heading">
                <div>
                    <h2>My Tasks</h2>
                    <p>
                        Manage your activities with AI priority
                        recommendations.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleAddTask}
                className="task-form"
            >
                <label htmlFor="task-title">
                    Task Title
                </label>

                <input
                    id="task-title"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    minLength={3}
                    maxLength={150}
                    required
                    placeholder="Contoh: Menyelesaikan tugas"
                />

                <label htmlFor="task-description">
                    Description
                </label>

                <textarea
                    id="task-description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    maxLength={1000}
                    placeholder="Masukkan deskripsi task..."
                    rows={3}
                />

                <div className="task-form-actions">

                    <button
                        type="button"
                        onClick={handleSuggest}
                        disabled={loading || saving}
                    >
                        {loading
                            ? 'Analyzing...'
                            : 'Suggest Priority with AI'}
                    </button>

                    <button
                        type="submit"
                        disabled={saving || loadingTasks}
                    >
                        {saving
                            ? 'Saving...'
                            : 'Add Task'}
                    </button>

                </div>
            </form>

            {error && (
                <p className="task-error" role="alert">
                    {error}
                </p>
            )}

            {reason && (
                <div className="ai-result">
                    <strong>AI Recommendation</strong>


                    <div className="task-priority-editor">
                        <label htmlFor="task-priority">
                            Recommended Priority
                        </label>

                        <select
                            id="task-priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>


                    <p>{reason}</p>

                    <small>
                        Rekomendasi ini masih berupa draft.
                        Periksa sebelum menyimpan task.
                    </small>
                </div>
            )}

            <div className="task-list">

                <h3>Task List ({tasks.length})</h3>

                {loadingTasks ? (
                    <p className="task-empty">
                        Loading tasks...
                    </p>
                ) : tasks.length === 0 ? (
                    <p className="task-empty">
                        Belum ada task. Tambahkan task pertamamu!
                    </p>
                ) : (
                    tasks.map(task => (
                        <article
                            className="task-card"
                            key={task.id}
                        >
                            <div>
                                <h4>{task.title}</h4>

                                <p>{task.description}</p>

                                <span
                                    className={`task-priority ${task.priority}`}
                                >
                                    {task.priority.toUpperCase()}
                                </span>

                                {task.reason && (
                                    <p className="task-reason">
                                        AI: {task.reason}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                className="task-delete"
                                onClick={() =>
                                    handleDeleteTask(task.id)
                                }
                                disabled={deletingId === task.id}
                            >
                                {deletingId === task.id
                                    ? 'Deleting...'
                                    : 'Delete'}
                            </button>
                        </article>
                    ))
                )}

            </div>
        </section>
    );
}

export default TaskManager;