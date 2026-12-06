import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<{
            headers: { authorization?: string };
            user?: Record<string, unknown>;
        }>();

        const authHeader = request.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException(
                'Access token tidak ditemukan.',
            );
        }

        const token = authHeader.slice(7).trim();

        if (!token) {
            throw new UnauthorizedException(
                'Access token tidak valid.',
            );
        }

        try {
            const payload = await this.jwtService.verifyAsync(token);
            request.user = payload;

            return true;
        } catch {
            throw new UnauthorizedException(
                'Access token tidak valid atau sudah kedaluwarsa.',
            );
        }
    }
}