import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    // REGISTER
    async register(registerDto: RegisterDto) {
        const passwordHash = await bcrypt.hash(
            registerDto.password,
            12,
        );

        const user = await this.usersService.createUser(
            registerDto.name,
            registerDto.email,
            passwordHash,
        );

        return {
            message: 'Registrasi berhasil.',
            user,
        };
    }

    // LOGIN
    async login(loginDto: LoginDto) {
        const user = await this.usersService.findByEmail(
            loginDto.email,
        );

        if (
            !user ||
            !(await bcrypt.compare(
                loginDto.password,
                user.passwordHash,
            ))
        ) {
            throw new UnauthorizedException(
                'Email atau password salah.',
            );
        }

        const payload = {
            sub: user.id,
            email: user.email,
        };

        const accessToken = await this.jwtService.signAsync(
            payload,
        );

        return {
            message: 'Login berhasil.',
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }
}