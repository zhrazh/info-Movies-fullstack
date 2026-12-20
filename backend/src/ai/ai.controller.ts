import {
    Body,
    Controller,
    Post,
    UseGuards,
} from '@nestjs/common';

import { AiService } from './ai.service';
import { SuggestPriorityDto } from './dto/suggest-priority.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Throttle } from '@nestjs/throttler';
import { UserThrottlerGuard } from '../auth/guards/user-throttler.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard, UserThrottlerGuard)
export class AiController {
    constructor(
        private readonly aiService: AiService,
    ) { }

    @Post('suggest-priority')
    @Throttle({
        default: {
            limit: 5,
            ttl: 60000,
        },
    })
    suggestPriority(
        @Body() dto: SuggestPriorityDto,
    ) {
        return this.aiService.suggestPriority(dto);
    }
}