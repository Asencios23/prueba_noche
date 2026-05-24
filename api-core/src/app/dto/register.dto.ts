import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'El correo debe ser un email válido' })
  email!: string; // <-- Nota el signo !

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password!: string; // <-- Nota el signo !

  @IsString()
  name!: string; // <-- Nota el signo !
}