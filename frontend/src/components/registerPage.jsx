import { useState } from 'react';

function RegisterPage({ onRegister, onLoginPage, loading }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Konfirmasi password tidak cocok.');
            return;
        }

        if (password.length < 8) {
            setError('Password minimal 8 karakter.');
            return;
        }

        const result = await onRegister({
            name: name.trim(),
            email: email.trim(),
            password,
        });

        if (!result.success) {
            setError(result.message);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="auth-brand">
                    <span className="brand-mark">✦</span>
                    <h1>infoMovies</h1>
                    <span className="welcome-label">JOIN OUR MOVIE SPACE</span>
                </div>

                <div className="auth-heading">
                    <h2>Create Account</h2>
                    <p>Buat akun untuk mulai mengelola review film.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label htmlFor="register-name">Full Name</label>
                    <input
                        id="register-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Nama lengkap"
                        autoComplete="name"
                        minLength="2"
                        maxLength="100"
                        required
                    />

                    <label htmlFor="register-email">Email Address</label>
                    <input
                        id="register-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="nama@email.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Minimal 8 karakter"
                        autoComplete="new-password"
                        minLength="8"
                        maxLength="72"
                        required
                    />

                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        placeholder="Ulangi password"
                        autoComplete="new-password"
                        required
                    />

                    {error && (
                        <p className="auth-error" role="alert">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <p className="auth-switch">
                    Sudah punya akun?{' '}
                    <button type="button" onClick={onLoginPage}>
                        Login
                    </button>
                </p>
            </section>
        </main>
    );
}

export default RegisterPage;