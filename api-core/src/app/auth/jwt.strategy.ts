import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // 1. ¿De dónde sacamos el token? Del encabezado "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // 2. No permitimos tokens expirados
      ignoreExpiration: false,
      // 3. Usamos LA MISMA llave secreta con la que firmamos en el auth.module.ts
      secretOrKey: process.env.JWT_SECRET || 'super-secreto-temporal-jala-2026',
    });
  }

  // 4. Si la firma es válida, Passport ejecuta esta función automáticamente.
  // El "payload" es lo que guardamos adentro del token cuando el usuario hizo login.
  async validate(payload: any) {
    // Lo que devolvamos aquí, NestJS lo inyectará mágicamente en "request.user"
    return { userId: payload.sub, email: payload.email };
  }
}