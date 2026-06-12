import { Injectable } from '@nestjs/common';
import { Cat } from './entities/cats.entity';
import { CreateCatDto } from './dtos/create-cat.dto';
import { UpdateCatDto } from './dtos/update-cat.dto'; 

@Injectable()
export class CatsService {

    private cats : Cat[] = [
        { 
            id: 1,
            name: 'Memin',
            age: 3,
            breed: 'Corriente'
        },
        { 
            id: 2,
            name: 'Pachón',
            age: 5,
            breed: 'Igual corriente'
        },
    ];

    /**n
     * tRetorna el arreglo de cat
     * @return Cat[]
     */
    findAll(): Cat[] {
        return this.cats;
    }

    // para crear un nuevo gato (usando Date.now() para el id único como en la clase)
    create(createCatDto: CreateCatDto): Cat {
        const newCat: Cat = {
            ...createCatDto, // tomando las propiedades de createCatDto
            id: Date.now(), // Timestamp numérico para generar un id único
        };

        this.cats.push(newCat);
        return newCat;
    }

    // Para actualizar un gato
    update(id: number, updateCatData: UpdateCatDto): Cat {
        const catIndex = this.cats.findIndex(cat => cat.id === id);
    
        // se combina lo que ya tenía el gato con los nuevos datos recibidos
        this.cats[catIndex] = {
            ...this.cats[catIndex],
            ...updateCatData,
        };

        return this.cats[catIndex];
    }

    // para eliminar un gato del arreglo
    remove(id: number) {
        this.cats = this.cats.filter(cat => cat.id !== id);
        return { message: 'Gato eliminado' };
    }

    // para buscar un gato por su ID
    findOne(id: number): Cat | undefined {
        return this.cats.find(cat => cat.id === id);
    }

}