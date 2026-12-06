import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) { }

  // CREATE: Menambahkan review
  async create(createReviewDto: CreateReviewDto) {
    try {
      return await this.prisma.review.create({
        data: {
          movieId: createReviewDto.movieId,
          movieTitle: createReviewDto.movieTitle,
          rating: createReviewDto.rating,
          content: createReviewDto.content,
          watchedAt: new Date(createReviewDto.watchedAt),
          posterPath: createReviewDto.posterPath ?? null,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Review untuk film ini sudah tersedia.',
        );
      }

      throw error;
    }
  }

  // READ ALL: Mengambil semua review
  async findAll() {
    return this.prisma.review.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // READ ONE: Mengambil review berdasarkan ID
  async findOne(id: number) {
    const review = await this.prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new NotFoundException(
        `Review dengan ID ${id} tidak ditemukan.`,
      );
    }

    return review;
  }

  // UPDATE: Mengubah review
  async update(
    id: number,
    updateReviewDto: UpdateReviewDto,
  ) {
    await this.findOne(id);

    try {
      const updateData: Prisma.ReviewUpdateInput = {
        ...(updateReviewDto.movieId !== undefined && {
          movieId: updateReviewDto.movieId,
        }),

        ...(updateReviewDto.movieTitle !== undefined && {
          movieTitle: updateReviewDto.movieTitle,
        }),

        ...(updateReviewDto.rating !== undefined && {
          rating: updateReviewDto.rating,
        }),

        ...(updateReviewDto.content !== undefined && {
          content: updateReviewDto.content,
        }),

        ...(updateReviewDto.watchedAt !== undefined && {
          watchedAt: new Date(updateReviewDto.watchedAt),
        }),

        ...(updateReviewDto.posterPath !== undefined && {
          posterPath: updateReviewDto.posterPath,
        }),
      };

      return await this.prisma.review.update({
        where: { id },
        data: updateData,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Review untuk film tersebut sudah tersedia.',
        );
      }

      throw error;
    }
  }

  // DELETE: Menghapus review
  async remove(id: number) {
    await this.findOne(id);

    const deletedReview = await this.prisma.review.delete({
      where: { id },
    });

    return {
      message: 'Review berhasil dihapus.',
      deletedReview,
    };
  }

  // QUERY TAMBAHAN: Menghitung jumlah review
  async getReviewStats() {
    const totalReviews = await this.prisma.review.count();

    const averageRating = await this.prisma.review.aggregate({
      _avg: {
        rating: true,
      },
    });

    return {
      totalReviews,
      averageRating: averageRating._avg.rating ?? 0,
    };
  }
}