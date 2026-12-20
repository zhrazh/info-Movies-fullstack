
import {
    Controller,
    Get,
    Post,
    Delete,
    Body,
    Param,
    ParseIntPipe,
    UseGuards,
    Req,
    UnauthorizedException,
} from '@nestjs/common';

import type { Request } from 'express';

import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

interface AuthenticatedRequest extends Request {
    user: {
        sub: number;
        email?: string;
    };
}

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
    constructor(
        private readonly tasksService: TasksService,
    ) { }

    private getUserId(req: AuthenticatedRequest): number {
        const userId = Number(req.user?.sub);

        if (!Number.isInteger(userId) || userId <= 0) {
            throw new UnauthorizedException(
                'Identitas pengguna tidak valid.',
            );
        }

        return userId;
    }

    // POST /tasks
    @Post()
    create(
        @Body() dto: CreateTaskDto,
        @Req() req: AuthenticatedRequest,
    ) {
        return this.tasksService.create(
            this.getUserId(req),
            dto,
        );
    }

    // GET /tasks
    @Get()
    findAll(@Req() req: AuthenticatedRequest) {
        return this.tasksService.findAll(
            this.getUserId(req),
        );
    }

    // DELETE /tasks/:id
    @Delete(':id')
    remove(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: AuthenticatedRequest,
    ) {
        return this.tasksService.remove(
            id,
            this.getUserId(req),
        );
    }
}