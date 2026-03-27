// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'users/users.module';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'your-jwt-secret', // Store this secret in environment variables (e.g., .env)
      signOptions: { expiresIn: '7h' }, // Token expiration time
    }),
    UsersModule, 
  ],
  providers: [AuthService, JwtStrategy, ], // AuthService, JwtStrategy, and UsersService will be injected here
  controllers: [AuthController], // AuthController to handle login route
})
export class AuthModule {}
