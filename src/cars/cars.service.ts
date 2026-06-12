import { Injectable } from '@nestjs/common';
import { Car } from './entities/cars.entity';
import { CreateCarDto } from './dtos/create-car.dto';
import { UpdateCarDto } from './dtos/update-car.dto';

@Injectable()
export class CarsService {

    private cars : Car[] = [
        { 
            id: 1,
            color: 'Rojo',
            model: 'Tsuru',
            year: 2005,
            price: 35000
        },
        { 
            id: 2,
            color: 'Negro',
            model: 'Jeta',
            year: 2015,
            price: 120000
        },
    ];

    /**n
     * tRetorna el arreglo de car
     * @return Car[]
     */
    findAll(): Car[] {
        return this.cars;
    }

    // para crear un nuevo carro (usando Date.now() para el id único como en la clase)
    create(createCarDto : CreateCarDto): Car {
        const newCar: Car = {
            ...createCarDto, // tomando las propiedades de createCarDto
            id: Date.now(), // Timestamp numérico para generar un id único
        };

        this.cars.push(newCar);
        return newCar;
    }

    // Para actualizar un carro
    update(id: number, updateCarData: UpdateCarDto): Car {
        const carIndex = this.cars.findIndex(car => car.id === id);
    
        // se combina lo que ya tenía el carro con los nuevos datos recibidos
        this.cars[carIndex] = {
            ...this.cars[carIndex],
            ...updateCarData,
        };

        return this.cars[carIndex];
    }

    // para eliminar un carro del arreglo
    remove(id: number) {
        this.cars = this.cars.filter(car => car.id !== id);
        return { message: 'Carro eliminado' };
    }

    // para buscar un carro por su ID
    findOne(id: number): Car | undefined {
        return this.cars.find(car => car.id === id);
    }

}