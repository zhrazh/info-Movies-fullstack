const API_URL = import.meta.env.VITE_API_URL;

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

async function tmdbRequest(endpoint, params = {}, signal) {
    if (!API_URL) {
        throw new Error('VITE_API_URL belum dikonfigurasi.');
    }

    const queryParams = new URLSearchParams(params);

    const query = queryParams.toString();

    const url = `${API_URL.replace(/\/$/, '')}/tmdb/${endpoint}${query ? `?${query}` : ''}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            accept: 'application/json',
        },
        signal,
    });

    if (!response.ok) {
        let message = `TMDB API Error: ${response.status}`;

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            // Gunakan pesan HTTP jika bukan JSON.
        }

        throw new Error(message);
    }

    return response.json();
}

export function getPopularMovies(signal) {
    return tmdbRequest('popular', {}, signal);
}

export function getTrendingMovies(signal) {
    return tmdbRequest('trending', {}, signal);
}

export function getTopRatedMovies(signal) {
    return tmdbRequest('top-rated', {}, signal);
}

export function getUpcomingMovies(signal) {
    return tmdbRequest('upcoming', {}, signal);
}

export function searchMovies(query, signal) {
    return tmdbRequest('search', { query }, signal);
}

export function getMovieDetails(movieId, signal) {
    return tmdbRequest(`detail/${movieId}`, {}, signal);
}

export function getPosterUrl(path, size = 'w500') {
    if (!path) return null;

    return `${IMAGE_BASE_URL}/${size}${path}`;
}

export function getBackdropUrl(path, size = 'w1280') {
    if (!path) return null;

    return `${IMAGE_BASE_URL}/${size}${path}`;
}