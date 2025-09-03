import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuariosRepository: Repository<Usuario>,
  ) {}

  findAll() {
    return this.usuariosRepository.find({ relations: ['rol'] });
  }

  findOne(id: number) {
    return this.usuariosRepository.findOne({
      where: { id_usuario: id },
      relations: ['rol'],
    });
  }

  findByUsername(username: string) {
    return this.usuariosRepository.findOne({
      where: { username },
      relations: ['rol'],
    });
  }

  // 👇 aquí hacemos el hash antes de guardar
  async create(usuario: Usuario) {
    usuario.password = await bcrypt.hash(usuario.password, 10);
    return this.usuariosRepository.save(usuario);
  }

  async remove(id: number) {
    await this.usuariosRepository.delete(id);
    return { deleted: true };
  }
}
