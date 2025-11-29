import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Vehiculo {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    marca: string;
    @Column()
    modelo: string;
    @Column()
    anio: number;
    @Column()
    color: string;
    @Column()
    matricula: string;
    @Column()
    kilometraje: number;
}
    