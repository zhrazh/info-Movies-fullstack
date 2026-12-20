import {
    IsInt,
    IsString,
    IsNumber,
    IsDateString,
    IsOptional,
    Min,
    Max,
    MinLength,
    MaxLength,
} from 'class-validator';

export class CreateReviewDto {
    @IsInt()
    @Min(1)
    movieId!: number;

    @IsString()
    @MinLength(1)
    movieTitle: string;

    @IsNumber()
    @Min(1)
    @Max(10)
    rating!: number;

    @IsString()
    @MinLength(10)
    @MaxLength(1500)
    content!: string;

    @IsDateString()
    watchedAt!: string;

    @IsOptional()
    @IsString()
    posterPath?: string;
}