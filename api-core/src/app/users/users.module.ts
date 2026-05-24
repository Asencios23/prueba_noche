import { Module } from '@nestjs/common';
import { UsersService } from './users.service';

@Module({
  providers: [UsersService],
  exports: [UsersService], // <-- ¡Añade esta línea para hacerlo público!
})
export class UsersModule {}