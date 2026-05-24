import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    // Este request.user es el objeto que devolvimos en la función "validate" de la JwtStrategy
    return request.user;
  },
);