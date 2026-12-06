import { useEffect, useState } from 'react';
import './App.css';

import Header from './components/header';
import Dashboard from './components/dashboard';
import TMDBMovies from './components/tmdbMovies';
import MovieCollection from './components/movieCollection';
import Watchlist from './components/watchlist';
import ReviewsPage from './components/reviewsPage';
import ReviewForm from './components/reviewForm';
import SettingsPage from './components/settingsPage';
import LoginPage from './components/loginPage';
import RegisterPage from './components/registerPage';
import TaskManager from './components/taskManager';

import {
  getCollection,
  saveCollection,
  getWatchlist,
  saveWatchlist,
  getSavedTheme,
  saveTheme
} from './utils/storage';

import {
  getReviews,
  createReview,
  updateReview,
  deleteReview
} from './services/reviewsApi';

import {
  loginUser,
  registerUser,
} from './services/authApi';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const [collection, setCollection] = useState(getCollection);
  const [watchlist, setWatchlist] = useState(getWatchlist);
  const [reviews, setReviews] = useState([]);

  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');
  const [retryReviews, setRetryReviews] = useState(0);

  const [theme, setTheme] = useState(getSavedTheme);
  const [reviewMovie, setReviewMovie] = useState(null);
  const [savingReview, setSavingReview] = useState(false);

  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem('infomovies-access-token')
  );

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('infomovies-current-user') || 'null'
      );
    } catch {
      return null;
    }
  });

  const [authPage, setAuthPage] = useState('login');
  const [authLoading, setAuthLoading] = useState(false);

  async function handleLogin(credentials) {
    setAuthLoading(true);

    try {
      const result = await loginUser(credentials);

      localStorage.setItem(
        'infomovies-access-token',
        result.accessToken
      );

      localStorage.setItem(
        'infomovies-current-user',
        JSON.stringify(result.user)
      );

      setAccessToken(result.accessToken);
      setCurrentUser(result.user);
      setActivePage('dashboard');
      setAuthPage('login');

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleRegister(userData) {
    setAuthLoading(true);

    try {
      await registerUser(userData);

      setAuthPage('login');

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    } finally {
      setAuthLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('infomovies-access-token');
    localStorage.removeItem('infomovies-current-user');

    setAccessToken(null);
    setCurrentUser(null);
    setReviews([]);
    setReviewMovie(null);
    setActivePage('dashboard');
    setAuthPage('login');
  }

  // Mengambil review dari backend NestJS
  useEffect(() => {
    if (!accessToken) {
      setReviews([]);
      setReviewsLoading(false);
      return;
    }

    let active = true;

    async function loadReviews() {
      setReviewsLoading(true);
      setReviewsError('');

      try {
        const data = await getReviews(accessToken);

        if (active) {
          setReviews(data);
        }
      } catch (error) {
        if (active) {
          setReviewsError(error.message);
        }
      } finally {
        if (active) {
          setReviewsLoading(false);
        }
      }
    }

    loadReviews();

    return () => {
      active = false;
    };
  }, [accessToken, retryReviews]);

  // Simpan Collection ke LocalStorage
  useEffect(() => {
    saveCollection(collection);
  }, [collection]);

  // Simpan Watchlist ke LocalStorage
  useEffect(() => {
    saveWatchlist(watchlist);
  }, [watchlist]);

  // Simpan tema
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  function navigate(page) {
    setActivePage(page);
    setReviewMovie(null);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function addToCollection(movie) {
    setCollection((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous;
      }

      return [
        { ...movie, watchStatus: 'plan' },
        ...previous
      ];
    });
  }

  function removeFromCollection(movieId) {
    setCollection((previous) =>
      previous.filter((movie) => movie.id !== movieId)
    );
  }

  function updateWatchStatus(movieId, status) {
    setCollection((previous) =>
      previous.map((movie) =>
        movie.id === movieId
          ? { ...movie, watchStatus: status }
          : movie
      )
    );
  }

  function addToWatchlist(movie) {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === movie.id)) {
        return previous;
      }

      return [movie, ...previous];
    });
  }

  function removeFromWatchlist(movieId) {
    setWatchlist((previous) =>
      previous.filter((movie) => movie.id !== movieId)
    );
  }

  function moveToCollection(movie) {
    addToCollection(movie);
    removeFromWatchlist(movie.id);
  }

  function startReview(movie) {
    setReviewMovie(movie);
    setActivePage('reviews');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // CREATE dan UPDATE melalui backend
  async function saveReview(review) {
    setSavingReview(true);
    setReviewsError('');

    try {
      const { id, releaseDate, ...reviewData } = review;

      let savedReview;

      if (id && reviews.some((item) => item.id === id)) {
        savedReview = await updateReview(id, reviewData, accessToken);

        setReviews((previous) =>
          previous.map((item) =>
            item.id === id ? savedReview : item
          )
        );
      } else {
        savedReview = await createReview(reviewData, accessToken);

        setReviews((previous) => [
          savedReview,
          ...previous
        ]);
      }

      // Review yang berhasil dibuat menambahkan film ke koleksi.
      setCollection((previous) => {
        if (previous.some((item) => item.id === savedReview.movieId)) {
          return previous;
        }

        return [
          {
            id: savedReview.movieId,
            title: savedReview.movieTitle,
            poster_path: savedReview.posterPath,
            watchStatus: 'watched'
          },
          ...previous
        ];
      });

      setReviewMovie(null);
      setActivePage('reviews');

      return true;
    } catch (error) {
      setReviewsError(error.message);
      return false;
    } finally {
      setSavingReview(false);
    }
  }

  // DELETE melalui backend
  async function removeReview(reviewId) {
    setReviewsError('');

    try {
      await deleteReview(reviewId, accessToken);

      setReviews((previous) =>
        previous.filter((review) => review.id !== reviewId)
      );
    } catch (error) {
      setReviewsError(error.message);
    }
  }

  function renderPage() {
    switch (activePage) {
      case 'discover':
        return (
          <TMDBMovies
            collection={collection}
            watchlist={watchlist}
            onAddToCollection={addToCollection}
            onAddToWatchlist={addToWatchlist}
            onWriteReview={startReview}
          />
        );

      case 'collection':
        return (
          <MovieCollection
            movies={collection}
            onUpdateStatus={updateWatchStatus}
            onRemove={removeFromCollection}
            onWriteReview={startReview}
          />
        );

      case 'watchlist':
        return (
          <Watchlist
            movies={watchlist}
            onRemove={removeFromWatchlist}
            onMoveToCollection={moveToCollection}
          />
        );

      case 'reviews':
        if (reviewMovie) {
          return (
            <ReviewForm
              movie={reviewMovie}
              onSave={saveReview}
              onCancel={() => setReviewMovie(null)}
            />
          );
        }

        return (
          <ReviewsPage
            reviews={reviews}
            loading={reviewsLoading}
            error={reviewsError}
            saving={savingReview}
            onRetry={() => setRetryReviews((value) => value + 1)}
            onSave={saveReview}
            onDelete={removeReview}
          />
        );

      case 'settings':
        return (
          <SettingsPage
            theme={theme}
            onThemeChange={setTheme}
          />
        );

      case 'dashboard':
      default:
        return (
          <>
            <Dashboard
              collection={collection}
              reviews={reviews}
              watchlist={watchlist}
              onNavigate={navigate}
            />
            <TaskManager accessToken={accessToken} />
          </>
        );
    }
  }

  if (!accessToken) {
    if (authPage === 'register') {
      return (
        <RegisterPage
          onRegister={handleRegister}
          onLoginPage={() => setAuthPage('login')}
          loading={authLoading}
        />
      );
    }

    return (
      <LoginPage
        onLogin={handleLogin}
        onRegisterPage={() => setAuthPage('register')}
        loading={authLoading}
      />
    );
  }

  return (
    <>
      <Header
        activePage={activePage}
        onNavigate={navigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main key={activePage}>
        {renderPage()}
      </main>

      <footer>
        <p>&copy; 2026 infoMovies. All rights reserved.</p>
        <p className="footer-attribution">
          Movie data provided by TMDB.
        </p>
      </footer>
    </>
  );
}

export default App;