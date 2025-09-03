import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateRepuestoDto {
  @IsString()
  nombre: string;

  @IsString()
  descripcion: string;

  @IsOptional()
  @IsString()
  imagen?: string;

  @IsString()
  marca: string;

  @IsInt()
  stock: number;
}
