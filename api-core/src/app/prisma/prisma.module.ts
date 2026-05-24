// apps/api-core/src/app/prisma/prisma.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // <-- ¡Magia Pura! Hace que PrismaService esté disponible en todos los módulos sin tener que importarlo cada vez.
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Lo exportamos para que otros módulos lo usen
})
export class PrismaModule {}