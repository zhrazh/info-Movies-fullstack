import { describe, it, expect } from 'vitest';
import { validateReviewInput } from '../reviewValidation';

describe('validateReviewInput', () => {
    it('should accept valid review input', () => {
        // Arrange
        const input = {
            content: 'Film ini sangat menarik dan bagus.',
            watchedAt: '2026-12-06',
        };

        // Act
        const result = validateReviewInput(input);

        // Assert
        expect(result).toBeNull();
    });

    it('should reject empty review', () => {
        const input = {
            content: '',
            watchedAt: '2026-12-06',
        };

        const result = validateReviewInput(input);

        expect(result).toBe(
            'Tuliskan review film terlebih dahulu.'
        );
    });

    it('should reject review shorter than 10 characters', () => {
        const input = {
            content: 'Bagus',
            watchedAt: '2026-12-06',
        };

        const result = validateReviewInput(input);

        expect(result).toBe(
            'Review minimal harus 10 karakter.'
        );
    });

    it('should reject review longer than 1500 characters', () => {
        const input = {
            content: 'A'.repeat(1501),
            watchedAt: '2026-12-06',
        };

        const result = validateReviewInput(input);

        expect(result).toBe(
            'Review maksimal 1500 karakter.'
        );
    });

    it('should reject missing watched date', () => {
        const input = {
            content: 'Film ini sangat menarik dan bagus.',
            watchedAt: '',
        };

        const result = validateReviewInput(input);

        expect(result).toBe(
            'Tanggal menonton wajib diisi.'
        );
    });
});