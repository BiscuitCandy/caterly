// src/health/health.controller.ts
import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('health')
export class HealthController {
  constructor(private readonly prismaService: PrismaService) {}

  @Get()
  async check() {
    const usersCount = await this.prismaService.user.count(); // <- direct, no.client
    return { status: 'ok', usersCount };
  }
}
