// apps/api-core/src/main.ts
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global: Todas las rutas empezarán con http://localhost:3000/api
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);

  // --- CONFIGURACIÓN DEL ARQUITECTO: VALIDACIÓN GLOBAL ---
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina del JSON cualquier campo que no esté definido en nuestro DTO (Evita inyección de datos).
      forbidNonWhitelisted: true, // Rechaza la petición lanzando un Error 400 si envían campos basura o no permitidos.
      transform: true, // Transforma automáticamente los JSON (texto) a Clases TypeScript reales e infiere tipos (ej. strings a números si se requiere).
    })
  );
  // -------------------------------------------------------

  // Habilitar CORS para que nuestro frontend en Next.js (puerto 4200) pueda consumir esta API sin bloqueos de seguridad del navegador.
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  Logger.log(
    `🚀 API Core corriendo en: http://localhost:${port}/${globalPrefix}`
  );
}

bootstrap();