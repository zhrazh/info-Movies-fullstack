import {
    Injectable,
    InternalServerErrorException,
    BadGatewayException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TmdbService {
    constructor(private configService: ConfigService) { }

    private async request(endpoint: string, params: Record<string, string> = {}) {
        const token = this.configService.get<string>('TMDB_ACCESS_TOKEN');

        if (!token) {
            throw new InternalServerErrorException(
                'TMDB_ACCESS_TOKEN belum dikonfigurasi di server.',
            );
        }

        const url = new URL(
            `https://api.themoviedb.org/3${endpoint}`,
        );

        url.searchParams.set('language', 'id-ID');

        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.set(key, value);
        });

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new BadGatewayException(
                data?.status_message || `TMDB API Error: ${response.status}`,
            );
        }

        return data;
    }

    getTrending() {
        return this.request('/trending/movie/week');
    }

    getPopular() {
        return this.request('/movie/popular');
    }

    getTopRated() {
        return this.request('/movie/top_rated');
    }

    getUpcoming() {
        return this.request('/movie/upcoming');
    }

    search(query: string) {
        return this.request('/search/movie', {
            query,
            include_adult: 'false',
        });
    }

    getDetails(id: number) {
        return this.request(`/movie/${id}`);
    }
}
