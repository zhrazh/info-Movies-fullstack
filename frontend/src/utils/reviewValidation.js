export function validateReviewInput({ content, watchedAt }) {
    if (!content || !content.trim()) {
        return 'Tuliskan review film terlebih dahulu.';
    }

    if (content.trim().length < 10) {
        return 'Review minimal harus 10 karakter.';
    }

    if (content.length > 1500) {
        return 'Review maksimal 1500 karakter.';
    }

    if (!watchedAt) {
        return 'Tanggal menonton wajib diisi.';
    }

    return null;
}