import {
    Controller,
    Get,
    Query,
    Param,
    ParseIntPipe,
    BadRequestException,
} from '@nestjs/common';
import { TmdbService } from './tmdb.service';

@Controller('tmdb')
export class TmdbController {
    constructor(private readonly tmdbService: TmdbService) { }

    @Get('trending')
    getTrending() {
        return this.tmdbService.getTrending();
    }

    @Get('popular')
    getPopular() {
        return this.tmdbService.getPopular();
    }

    @Get('top-rated')
    getTopRated() {
        return this.tmdbService.getTopRated();
    }

    @Get('upcoming')
    getUpcoming() {
        return this.tmdbService.getUpcoming();
    }

    @Get('search')
    search(@Query('query') query: string) {
        if (!query?.trim()) {
            throw new BadRequestException('Query pencarian wajib diisi.');
        }

        return this.tmdbService.search(query.trim());
    }

    @Get('detail/:id')
    getDetails(@Param('id', ParseIntPipe) id: number) {
        return this.tmdbService.getDetails(id);
    }
}
