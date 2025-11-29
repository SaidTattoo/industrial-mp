import { Injectable } from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { UpdateKilometrajeDto } from './dto/update-Kilometraje.dto';
import { User } from 'src/users/entities/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehiculo } from './entities/vehiculo.entity';

@Injectable()
export class VehiculosService { 
  constructor(@InjectRepository(Vehiculo) private userRepo: Repository<Vehiculo>,) {}
  
  async create(createVehiculo: CreateVehiculoDto) {
   const vehiculo   = this.userRepo.create(createVehiculo);
   return await this.userRepo.save(vehiculo);
  }

  findAll() {
    return  this.userRepo.find();
  }

  findOne(id: number) {
    return  this.userRepo.findOneBy({id});
  }

  updateKilometraje(id: number, updateKilometrajeDto: UpdateKilometrajeDto) {
    const vehiculo = this.userRepo.update(id , { kilometraje: updateKilometrajeDto.kilometraje})

    return `This action updates the kilometraje of a #${id} vehiculo ${updateKilometrajeDto.kilometraje}`;
  }

  update(id: number, updateVehiculoDto: UpdateVehiculoDto) {
    return `This action updates a #${id} vehiculo`;
  }

  remove(id: number) {
    return `This action removes a #${id} vehiculo`;
  }
}
