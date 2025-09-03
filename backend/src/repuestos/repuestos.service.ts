import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Repuesto } from './repuesto.entity';
import { CreateRepuestoDto } from './dto/create-repuesto.dto';
import { UpdateRepuestoDto } from './dto/update-repuesto.dto';

@Injectable()
export class RepuestosService {
  constructor(
    @InjectRepository(Repuesto)
    private repuestosRepository: Repository<Repuesto>,
  ) {}

  async findAll(): Promise<Repuesto[]> {
    return await this.repuestosRepository.find();
  }

  async findOne(id: number): Promise<Repuesto> {
    const repuesto = await this.repuestosRepository.findOneBy({ id_repuesto: id });
    if (!repuesto) {
      throw new NotFoundException(`Repuesto con id ${id} no encontrado`);
    }
    return repuesto;
  }

  async create(data: CreateRepuestoDto): Promise<Repuesto> {
    const nuevo = this.repuestosRepository.create(data);
    return await this.repuestosRepository.save(nuevo);
  }

  async update(id: number, data: UpdateRepuestoDto): Promise<Repuesto> {
    await this.repuestosRepository.update(id, data);
    return this.findOne(id); // aquí ya devuelve el repuesto actualizado
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const result = await this.repuestosRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Repuesto con id ${id} no encontrado`);
    }
    return { deleted: true, id };
  }
}
