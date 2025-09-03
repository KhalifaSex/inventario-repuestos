import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('repuestos')
export class Repuesto {
  @PrimaryGeneratedColumn()
  id_repuesto: number;

  @Column()
  nombre: string;

  @Column()
  descripcion: string;

  @Column({ nullable: true })
  imagen: string;

  @Column()
  marca: string;

  @Column('int')
  stock: number;
}
