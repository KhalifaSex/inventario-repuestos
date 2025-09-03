import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { Usuario } from './usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario])],  // 👈 IMPORTANTE
  providers: [UsuariosService],
  controllers: [UsuariosController],
  exports: [TypeOrmModule], // opcional si otros módulos usan Usuario
})
export class UsuariosModule {}
