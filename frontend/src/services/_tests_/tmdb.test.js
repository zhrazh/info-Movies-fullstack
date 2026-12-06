import { describe, it, expect } from 'vitest';
import { getPosterUrl } from '../tmdb';

describe('getPosterUrl', () => {
    it('should return poster URL with default size', () => {
        // Arrange
        const path = '/abc123.jpg';

        // Act
        const result = getPosterUrl(path);

        // Assert
        expect(result).toBe(
            'https://image.tmdb.org/t/p/w500/abc123.jpg'
        );
    });

    it('should return poster URL with custom size', () => {
        const path = '/abc123.jpg';

        const result = getPosterUrl(path, 'w342');

        expect(result).toBe(
            'https://image.tmdb.org/t/p/w342/abc123.jpg'
        );
    });

    it('should return null when poster path is empty', () => {
        const result = getPosterUrl('');

        expect(result).toBeNull();
    });

    it('should return null when poster path is null', () => {
        const result = getPosterUrl(null);

        expect(result).toBeNull();
    });
});