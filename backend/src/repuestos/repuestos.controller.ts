import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { RepuestosService } from './repuestos.service';
import { CreateRepuestoDto } from './dto/create-repuesto.dto';
import { UpdateRepuestoDto } from './dto/update-repuesto.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('repuestos')
@UseGuards(JwtAuthGuard, RolesGuard) // 👈 primero valida token, luego rol
export class RepuestosController {
  constructor(private readonly repuestosService: RepuestosService) {}

  // ✅ público para todos los que tengan token
  @Get()
  findAll() {
    return this.repuestosService.findAll();
  }

  // ✅ solo admin
  @Roles('admin')
  @Post()
  create(@Body() data: CreateRepuestoDto) {
    return this.repuestosService.create(data);
  }

  // ✅ solo admin
  @Roles('admin')
  @Put(':id')
  update(@Param('id') id: string, @Body() data: UpdateRepuestoDto) {
    return this.repuestosService.update(+id, data);
  }

  // ✅ solo admin
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.repuestosService.remove(+id);
  }
}
