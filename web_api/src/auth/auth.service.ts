// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginUserDTO } from '../users/dto/loginuser.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // Validate user credentials
  async validateUser(credentials: LoginUserDTO) {
    const { email, phoneNo, password, isEmail } = credentials;

    // Find user by email or phone
    const user = isEmail
      ? await this.usersService.findByEmail(email)
      : await this.usersService.findByPhoneNo(phoneNo);

    if (!user) return null;

    // Compare hashed passwords
    const isPasswordValid = await bcrypt.compare(password, user.hashWord);
    return isPasswordValid ? user : null;
  }

  // Login → returns JWT + status
  async login(credentials: LoginUserDTO) {
    const user = await this.validateUser(credentials);

    if (!user) {
      return { status: false, message: 'Invalid credentials' };
    }

    const payload = { email: user.email, sub: user.id, role: user.role };
    const access_token = this.jwtService.sign(payload); // async-ready

    return {
      status: true,
      message: 'Login successful',
      access_token,
      user: { id: user.id, email: user.email, role: user.role },
    };
  }

  // Async token verification
  async verifyToken(token: string) {
    try {
      // Decode JWT
      const decoded = this.jwtService.verify(token) as {
        sub: string;
        email: string;
        role: string;
      };

      // Optional: fetch user from DB to ensure they exist
      const user = await this.usersService.findById(decoded.sub);
      if (!user) throw new UnauthorizedException('User not found');

      return { id: user.id, email: user.email, role: user.role };
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}