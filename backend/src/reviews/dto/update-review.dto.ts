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

export class UpdateReviewDto {
    @IsOptional()
    @IsInt()
    @Min(1)
    movieId?: number;

    @IsOptional()
    @IsString()
    @MinLength(1)
    movieTitle?: string;

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Max(10)
    rating?: number;

    @IsOptional()
    @IsString()
    @MinLength(10)
    @MaxLength(1500)
    content?: string;

    @IsOptional()
    @IsDateString()
    watchedAt?: string;

    @IsOptional()
    @IsString()
    posterPath?: string;
}