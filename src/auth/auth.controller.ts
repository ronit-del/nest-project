import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AuthService } from './auth.service.ts';
import { CreateAuthDto } from './dto/register-auth.dto.ts';
import { ApiTags } from '@nestjs/swagger';
import { LoginAuthDto } from './dto/login-auth.dto.ts';

@ApiTags('Auth (PostgreSQL)')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    register(@Body() dto: CreateAuthDto) {
        return this.authService.register(dto);
    }

    @Post('login')
    login(@Body() dto: LoginAuthDto) {
        return this.authService.login(dto);
    }
}
