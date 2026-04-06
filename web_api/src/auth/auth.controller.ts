// src/auth/auth.controller.ts
import { Controller, Post, Body, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDTO } from '../users/dto/loginuser.dto';
import { FastifyRequest } from 'fastify';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('loginUser')
  async login(@Body() loginData: LoginUserDTO) {
    return this.authService.login(loginData);
  }

  @Post('verifyToken')
  async verifyToken(@Req() req: FastifyRequest) {
    const authHeader = req.headers['authorization'] as string;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { valid: false };
    }

    const token = authHeader.split(' ')[1];

    try {
      // Async verification
      const user = await this.authService.verifyToken(token);
      return { valid: true, user };
    } catch (err) {
      console.error('Token verification failed:', err.message);
      return { valid: false };
    }
  }
}