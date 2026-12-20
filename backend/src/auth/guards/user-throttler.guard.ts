
import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
    protected async getTracker(
        req: Record<string, any>,
    ): Promise<string> {
        const userId = req.user?.sub;

        if (userId !== undefined && userId !== null) {
            return `user-${userId}`;
        }

        return req.ip || 'unknown';
    }
}