
import {
    IsString,
    IsOptional,
    IsEnum,
    MinLength,
    MaxLength,
} from 'class-validator';

import { TaskPriority } from '@prisma/client';

export class CreateTaskDto {
    @IsString()
    @MinLength(2)
    @MaxLength(150)
    title!: string;

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?: string;

    @IsEnum(TaskPriority)
    priority!: TaskPriority;

    @IsOptional()
    @IsString()
    @MaxLength(200)
    reason?: string;
}