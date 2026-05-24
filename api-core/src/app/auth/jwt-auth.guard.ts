import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
// Extender de AuthGuard('jwt') conecta este guardia con la JwtStrategy que acabamos de crear
export class JwtAuthGuard extends AuthGuard('jwt') {}