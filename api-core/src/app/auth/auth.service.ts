import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  // 1. REGISTRO DE USUARIO
  async register(registerDto: RegisterDto) {
    // Verificamos si el correo ya existe
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('El correo ya está registrado en Jala');
    }

    // Encriptamos la contraseña (10 es el número de "Salt rounds", el estándar seguro)
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    // Creamos el usuario
    const newUser = await this.usersService.create({
      email: registerDto.email,
      name: registerDto.name,
      password: hashedPassword,
    });

    // POR SEGURIDAD: Nunca devolvemos la contraseña (ni siquiera encriptada) al frontend
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  // 2. INICIO DE SESIÓN
  async login(loginDto: LoginDto) {
    // Buscamos al usuario
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Comparamos la contraseña en texto plano con la encriptada en la BD
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Si todo está bien, le fabricamos su "Pulsera VIP" (JWT)
    const payload = { sub: user.id, email: user.email }; // "sub" (Subject) es el estándar JWT para el ID

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }
}