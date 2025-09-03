import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepuestosService } from './repuestos.service';
import { RepuestosController } from './repuestos.controller';
import { Repuesto } from './repuesto.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Repuesto])],
  providers: [RepuestosService],
  controllers: [RepuestosController],
})
export class RepuestosModule {}
