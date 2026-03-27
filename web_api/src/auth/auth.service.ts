// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { LoginUserDTO } from '../users/dto/loginuser.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(credentials: LoginUserDTO) {
    const { email, phoneNo, password, isEmail } = credentials;

    let user = null;

    // Find user by email or phone number
    if (isEmail) {
      user = await this.usersService.findByEmail(email);
    } else {
      user = await this.usersService.findByPhoneNo(phoneNo);
    }

    if (user && await bcrypt.compare(password, user.hashWord)) {
      // If user exists and passwords match
      return user;
    }

    return null; // Invalid user or incorrect password
  }

  // Login method that generates a JWT token
  async login(credentials: LoginUserDTO) {
    const user = await this.validateUser(credentials);
    if (!user) {
      return { status: false, message: 'Invalid credentials' };
    }

    const payload = { email: user.email, sub: user.id, role: "user" }; // JWT payload
    const access_token = this.jwtService.sign(payload); // Generate the token

    return {
      status: true,
      message: 'Login successful',
      access_token,
    };
  }
}
