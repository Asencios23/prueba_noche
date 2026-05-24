import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  // Inyectamos Prisma (la enfermera entregando el bisturí)
  constructor(private prisma: PrismaService) {}

  // Buscar un usuario por su email
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  // Crear un nuevo usuario en la BD
  async create(data: any) {
    return this.prisma.user.create({
      data,
    });
  }
}