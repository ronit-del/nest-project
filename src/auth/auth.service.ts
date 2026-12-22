import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { User } from './entities/auth.entity.ts';
import { CreateAuthDto } from './dto/register-auth.dto.ts';
import { LoginAuthDto } from './dto/login-auth.dto.ts';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    private hashPassword(password: string): string {
        const salt = randomBytes(16).toString('hex');
        const hash = scryptSync(password, salt, 64).toString('hex');

        return `${salt}:${hash}`;
    }

    private verifyPassword(password: string, stored: string): boolean {
        const [salt, key] = stored.split(':');

        if (!salt || !key) {
            return false;
        }

        const hashBuffer = scryptSync(password, salt, 64);
        const keyBuffer = Buffer.from(key, 'hex');

        return timingSafeEqual(hashBuffer, keyBuffer);
    }

    async register(dto: CreateAuthDto) {
        const existing = await this.userRepository.findOneBy({ email: dto.email });

        if (existing) {
            throw new ConflictException('Email already registered');
        }

        const user = this.userRepository.create({
            name: dto.name,
            email: dto.email,
            password: this.hashPassword(dto.password),
        });

        const saved = await this.userRepository.save(user);
        const { password: _, ...result } = saved;
        return result;
    }

    async login(dto: LoginAuthDto) {
        const user = await this.userRepository.findOne({
            where: { email: dto.email },
            select: { id: true, email: true, password: true, },
        });

        if (!user || !this.verifyPassword(dto.password, user.password)) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const { password: _, ...result } = user;
        return {
            message: 'Login successful',
            user: result,
        };
    }

    findAll() {
        return `This action returns all auth`;
    }

    findOne(id: number) {
        return `This action returns a #${id} auth`;
    }

    remove(id: number) {
        return `This action removes a #${id} auth`;
    }
}
