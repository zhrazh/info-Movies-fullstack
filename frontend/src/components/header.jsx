const navigation = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'discover', label: 'Discover' },
    { id: 'collection', label: 'My Collection' },
    { id: 'reviews', label: 'My Reviews' },
    { id: 'watchlist', label: 'Watchlist' },
    { id: 'settings', label: 'Settings' },
];

function Header({
    activePage,
    onNavigate,
    currentUser,
    onLogout,
}) {
    return (
        <header id="mainHeader">
            <div className="header-inner">
                <button
                    id="appBranding"
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    title="Kembali ke Dashboard"
                >
                    <span className="brand-mark">✦</span>
                    <span>infoMovies</span>
                </button>

                <nav
                    className="site-navigation"
                    aria-label="Main navigation"
                >
                    {navigation.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={`site-nav-link ${activePage === item.id ? 'active' : ''
                                }`}
                            onClick={() => onNavigate(item.id)}
                            aria-current={
                                activePage === item.id ? 'page' : undefined
                            }
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="header-account">
                    <span className="header-user-name">
                        {currentUser?.name}
                    </span>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;