import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'El correo debe ser un email válido' })
  email!: string; // <-- Nota el signo !

  @IsString()
  password!: string; // <-- Nota el signo !
}