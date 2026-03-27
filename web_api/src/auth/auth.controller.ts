// src/auth/auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDTO } from '../users/dto/loginuser.dto'; // Login DTO

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Login route
  @Post('loginUser')
  async login(@Body() loginData: LoginUserDTO) {
    console.log("Entered auth controller");
    return this.authService.login(loginData);
  }
}
