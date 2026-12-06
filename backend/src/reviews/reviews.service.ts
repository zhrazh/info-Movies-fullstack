import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewsService {
  private reviews: Review[] = [];
  private nextId = 1;

  // CREATE: Menambahkan review baru
  create(createReviewDto: CreateReviewDto): Review {
    const existingReview = this.reviews.find(
      (review) => review.movieId === createReviewDto.movieId,
    );

    if (existingReview) {
      throw new ConflictException(
        'Review untuk film ini sudah tersedia.',
      );
    }

    const newReview: Review = {
      id: this.nextId++,
      movieId: createReviewDto.movieId,
      movieTitle: createReviewDto.movieTitle,
      rating: createReviewDto.rating,
      content: createReviewDto.content,
      watchedAt: createReviewDto.watchedAt,
      posterPath: createReviewDto.posterPath || '',
      createdAt: new Date().toISOString(),
    };

    this.reviews.push(newReview);

    return newReview;
  }

  // READ ALL: Menampilkan seluruh review
  findAll(): Review[] {
    return this.reviews;
  }

  // READ ONE: Menampilkan review berdasarkan ID
  findOne(id: number): Review {
    const review = this.reviews.find(
      (item) => item.id === id,
    );

    if (!review) {
      throw new NotFoundException(
        `Review dengan ID ${id} tidak ditemukan.`,
      );
    }

    return review;
  }

  // UPDATE: Mengubah review berdasarkan ID
  update(
    id: number,
    updateReviewDto: UpdateReviewDto,
  ): Review {
    const review = this.findOne(id);

    if (updateReviewDto.movieId !== undefined) {
      const duplicateReview = this.reviews.find(
        (item) =>
          item.movieId === updateReviewDto.movieId &&
          item.id !== id,
      );

      if (duplicateReview) {
        throw new ConflictException(
          'Review untuk film tersebut sudah tersedia.',
        );
      }
    }

    Object.assign(review, updateReviewDto);

    return review;
  }

  // DELETE: Menghapus review berdasarkan ID
  remove(id: number): { message: string; deletedReview: Review } {
    const review = this.findOne(id);

    this.reviews = this.reviews.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Review berhasil dihapus.',
      deletedReview: review,
    };
  }
}