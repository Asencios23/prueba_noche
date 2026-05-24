import { Controller, Post, Body, HttpCode, HttpStatus,Get,UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';

import { JwtAuthGuard } from './jwt-auth.guard';
import { CurrentUser } from './current-user.decorator';

// El prefijo 'auth' significa que estas rutas serán: http://localhost:3000/api/auth/...
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    // Gracias al ValidationPipe, si el body no cumple con RegisterDto,
    // NestJS rechazará la petición automáticamente antes de llegar aquí.
    return this.authService.register(registerDto);
  }

  @HttpCode(HttpStatus.OK) // Por defecto los POST devuelven 201 Created. Login solo verifica, así que devolvemos 200 OK.
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }


// --- NUEVA RUTA PROTEGIDA ---
  @UseGuards(JwtAuthGuard) // <-- ¡EL GUARDAESPALDAS EN ACCIÓN!
  @Get('profile')
  getProfile(@CurrentUser() user: any) { // <-- ¡EL ESCÁNER EN ACCIÓN!
    // Si llegas aquí, el token era válido. Si no, el Guardia lanza Error 401 Unauthorized antes.
    return {
      message: '¡Bienvenido a la zona VIP!',
      usuario_autenticado: user
    };
  }
}