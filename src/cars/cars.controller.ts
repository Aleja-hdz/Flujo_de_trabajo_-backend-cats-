import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CarsService } from './cars.service';
import type { Car } from './entities/cars.entity';
import { CreateCarDto } from './dtos/create-car.dto';
import { UpdateCarDto } from './dtos/update-car.dto';

@Controller() // Dejamos el controlador vacío para escribir la ruta exacta en cada método
export class CarsController {
    constructor(private carsService : CarsService) {}

    @Get('cars') // get normal -> localhost:3000/cars
    findAll(): Car[] {
        return this.carsService.findAll();
    }

    @Get('cars/:id') // get por id -> localhost:3000/cars/1
    findOne(@Param('id') id: string): Car | undefined {
        // Se convierte el id que viene como string en la url a número usando number()
        return this.carsService.findOne(Number(id));
    }

    // recibe y guarda el nuevo registro -> localhost:3000/cars
    @Post('cars')
    create(@Body() createCarDto: CreateCarDto): Car {
        return this.carsService.create(createCarDto);
    }

    // para actualización del registro EN SINGULAR -> localhost:3000/car/1
    @Patch('car/:id')
    update(@Param('id') id: string, @Body() updateCarData: UpdateCarDto): Car {
        return this.carsService.update(Number(id), updateCarData);
    }

    // para eliminar un registro con el id especificado EN SINGULAR -> localhost:3000/car/1
    @Delete('car/:id')
    remove(@Param('id') id: string) {
        return this.carsService.remove(Number(id));
    }
}