
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // CREATE TASK
  async create(userId: number, dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        priority: dto.priority,
        reason: dto.reason,
        userId,
      },
    });
  }

  // READ TASK BERDASARKAN USER
  async findAll(userId: number) {
    return this.prisma.task.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // DELETE TASK
  async remove(id: number, userId: number) {
    const result = await this.prisma.task.deleteMany({
      where: {
        id,
        userId,
      },
    });

    if (result.count === 0) {
      throw new NotFoundException(
        'Task tidak ditemukan.',
      );
    }

    return {
      message: 'Task berhasil dihapus.',
    };
  }
}