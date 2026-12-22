import { NodeAdapter } from '@nestjs/platform-node';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.ts';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
    const app = await NestFactory.create(AppModule, new NodeAdapter());

    const config = new DocumentBuilder().setTitle('My Backend API').setDescription('API documentation').setVersion('1.0').build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);

    await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
