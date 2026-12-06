import { useEffect, useState } from 'react';
import { suggestPriority } from '../services/aiApi';

const STORAGE_KEY = 'infomovies-tasks';

function TaskManager({ accessToken }) {
    const [tasks, setTasks] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY) || '[]'
            );
        } catch {
            return [];
        }
    });

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );
    }, [tasks]);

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

    function handleAddTask(event) {
        event.preventDefault();

        if (title.trim().length < 3) {
            setError('Judul task minimal 3 karakter.');
            return;
        }

        const newTask = {
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
            priority,
            reason,
        };

        setTasks(previous => [newTask, ...previous]);

        setTitle('');
        setDescription('');
        setPriority('medium');
        setReason('');
        setError('');
    }

    function handleDeleteTask(id) {
        setTasks(previous =>
            previous.filter(task => task.id !== id)
        );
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

            <form onSubmit={handleAddTask} className="task-form">
                <label htmlFor="task-title">Task Title</label>
                <input
                    id="task-title"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    minLength={3}
                    maxLength={200}
                    required
                    placeholder="Contoh: Menyelesaikan review film"
                />

                <label htmlFor="task-description">
                    Description
                </label>
                <textarea
                    id="task-description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    maxLength={500}
                    placeholder="Masukkan deskripsi task..."
                    rows={3}
                />

                <div className="task-form-actions">
                    <button
                        type="button"
                        onClick={handleSuggest}
                        disabled={loading}
                    >
                        {loading
                            ? 'Analyzing...'
                            : 'Suggest Priority with AI'}
                    </button>

                    <button type="submit">
                        Add Task
                    </button>
                </div>
            </form>

            {error && (
                <p className="task-error">{error}</p>
            )}

            {reason && (
                <div className="ai-result">
                    <strong>AI Recommendation</strong>

                    <p>
                        Priority:{' '}
                        <strong>{priority.toUpperCase()}</strong>
                    </p>

                    <p>{reason}</p>
                </div>
            )}

            <div className="task-list">
                <h3>Task List ({tasks.length})</h3>

                {tasks.length === 0 ? (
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

                                <span className={`task-priority ${task.priority}`}>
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
                            >
                                Delete
                            </button>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}

export default TaskManager;