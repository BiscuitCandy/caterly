import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { HealthModule } from './health/health.module';
import { AuthModule } from './auth/auth.module';
import { VendorModule } from './vendor/vendor.module';

@Module({
  imports: [UsersModule, HealthModule, AuthModule, VendorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
