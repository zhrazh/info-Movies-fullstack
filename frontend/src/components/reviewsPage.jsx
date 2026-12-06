import { useState } from 'react';
import { getPosterUrl } from '../services/tmdb';
import ReviewForm from './reviewForm';

function ReviewsPage({
    reviews,
    loading,
    error,
    saving,
    onRetry,
    onSave,
    onDelete
}) {
    const [editingReview, setEditingReview] = useState(null);

    async function handleEditSave(review) {
        const result = await onSave(review);

        if (result) {
            setEditingReview(null);
        }
    }

    if (editingReview) {
        const movie = {
            id: editingReview.movieId,
            title: editingReview.movieTitle,
            poster_path: editingReview.posterPath,
            release_date: editingReview.releaseDate
        };

        return (
            <ReviewForm
                movie={movie}
                existingReview={editingReview}
                onSave={handleEditSave}
                onCancel={() => setEditingReview(null)}
                saving={saving}
            />
        );
    }

    return (
        <section className="personal-page">
            <div className="personal-heading">
                <span className="welcome-label">YOUR MOVIE JOURNAL</span>
                <h1>My Reviews</h1>
                <p>Semua rating dan ulasan film yang pernah kamu tulis.</p>
            </div>

            {error && (
                <div className="reviews-api-error" role="alert">
                    <strong>Gagal memproses data review</strong>
                    <p>{error}</p>
                    <button type="button" onClick={onRetry}>
                        ↻ Coba Lagi
                    </button>
                </div>
            )}

            {loading ? (
                <div className="personal-empty" role="status">
                    <div className="tmdb-spinner"></div>
                    <h3>Memuat Review...</h3>
                    <p>Mengambil data dari backend NestJS.</p>
                </div>
            ) : (
                <>
                    <div className="review-summary">
                        <div>
                            <strong>{reviews.length}</strong>
                            <span>Total Reviews</span>
                        </div>

                        <div>
                            <strong>
                                {reviews.length
                                    ? (
                                        reviews.reduce(
                                            (sum, item) => sum + Number(item.rating),
                                            0
                                        ) / reviews.length
                                    ).toFixed(1)
                                    : '0.0'}
                            </strong>
                            <span>Average Personal Rating</span>
                        </div>
                    </div>

                    {reviews.length === 0 ? (
                        <div className="personal-empty">
                            <span>✍️</span>
                            <h3>Belum Ada Review</h3>
                            <p>
                                Buka Discover, pilih film, kemudian tulis review pertamamu.
                            </p>
                        </div>
                    ) : (
                        <div className="review-list">
                            {reviews.map((review) => (
                                <article className="review-card" key={review.id}>
                                    {review.posterPath ? (
                                        <img
                                            src={getPosterUrl(review.posterPath, 'w342')}
                                            alt={`Poster ${review.movieTitle}`}
                                        />
                                    ) : (
                                        <div className="review-no-poster">🎬</div>
                                    )}

                                    <div className="review-card-content">
                                        <div className="review-card-heading">
                                            <div>
                                                <h3>{review.movieTitle}</h3>
                                                <span>
                                                    Movie ID: {review.movieId}
                                                </span>
                                            </div>

                                            <strong className="review-rating">
                                                ★ {Number(review.rating).toFixed(1)}/10
                                            </strong>
                                        </div>

                                        <p className="review-date">
                                            Watched: {review.watchedAt}
                                        </p>

                                        <p className="review-text">
                                            {review.content}
                                        </p>

                                        <div className="review-actions">
                                            <button
                                                type="button"
                                                onClick={() => setEditingReview(review)}
                                            >
                                                Edit Review
                                            </button>

                                            <button
                                                type="button"
                                                className="remove-button"
                                                onClick={() => {
                                                    if (
                                                        window.confirm(
                                                            `Hapus review ${review.movieTitle}?`
                                                        )
                                                    ) {
                                                        onDelete(review.id);
                                                    }
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default ReviewsPage;