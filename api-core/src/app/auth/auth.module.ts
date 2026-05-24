import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module'; // Importamos el módulo de usuarios
import { JwtStrategy } from './jwt.strategy'; // <-- Importar


@Module({
  imports: [
    UsersModule,
    PassportModule,
    // Configuramos la máquina que fabrica los JWT
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'super-secreto-temporal-jala-2026',
      signOptions: { expiresIn: '1d' }, // La pulsera caduca en 1 día
    }),
  ],
  providers: [AuthService,JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}