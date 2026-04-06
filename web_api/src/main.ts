import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
    FastifyAdapter,
    NestFastifyApplication,
} from '@nestjs/platform-fastify';

async function bootstrap() {
    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter(),
    );

    // Global API prefix
    app.setGlobalPrefix('api');

    // Enable CORS (Fastify way)
    await app.register(require('@fastify/cors'), {
        origin: 'http://localhost:3001',
        credentials: true,
    });

    await app.listen(3000, '0.0.0.0');
}
bootstrap();
