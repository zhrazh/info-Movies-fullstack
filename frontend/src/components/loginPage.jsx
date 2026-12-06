import { useState } from 'react';

function LoginPage({ onLogin, onRegisterPage, loading }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (!email.trim() || !password) {
            setError('Email dan password wajib diisi.');
            return;
        }

        const result = await onLogin({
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
                    <span className="welcome-label">YOUR PERSONAL MOVIE SPACE</span>
                </div>

                <div className="auth-heading">
                    <h2>Welcome Back!</h2>
                    <p>Login untuk mengakses koleksi dan review film kamu.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label htmlFor="login-email">Email Address</label>
                    <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="nama@email.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Masukkan password"
                        autoComplete="current-password"
                        required
                    />

                    {error && (
                        <p className="auth-error" role="alert">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Signing In...' : 'Login'}
                    </button>
                </form>

                <p className="auth-switch">
                    Belum punya akun?{' '}
                    <button type="button" onClick={onRegisterPage}>
                        Register
                    </button>
                </p>
            </section>
        </main>
    );
}

export default LoginPage;