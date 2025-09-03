import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './rol.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Rol)
    private rolesRepository: Repository<Rol>,
  ) {}

  findAll() {
    return this.rolesRepository.find();
  }

  findOne(id: number) {
    return this.rolesRepository.findOneBy({ id_rol: id });
  }

  create(rol: Rol) {
    return this.rolesRepository.save(rol);
  }

  async remove(id: number) {
    await this.rolesRepository.delete(id);
    return { deleted: true };
  }
}
