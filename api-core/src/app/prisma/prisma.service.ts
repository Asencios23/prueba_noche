import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Creamos el Pool de conexiones nativo de PostgreSQL
    // process.env.DATABASE_URL se inyecta automáticamente por Nx y dotenv
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    // 2. Envolvemos el pool en el adaptador de Prisma
    const adapter = new PrismaPg(pool);

    // 3. Inyectamos el adaptador en el PrismaClient (El estándar de v7)
    super({ adapter });
  }

  async onModuleInit() {
    // Nos conectamos a la base de datos cuando arranca NestJS
    await this.$connect();
    Logger.log('📦 Conexión a PostgreSQL establecida vía Prisma Adapter (v7)', 'PrismaService');
  }
}