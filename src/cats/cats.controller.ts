import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CatsService } from './cats.service';
import type { Cat } from './entities/cats.entity';
import { CreateCatDto } from './dtos/create-cat.dto';
import { UpdateCatDto } from './dtos/update-cat.dto';

@Controller('cats')//lo que esta entre comillas ('task'), es el recuerso que llevara la web: miweb.com/task
export class CatsController {
    constructor(private catsService : CatsService) {}

    @Get() //get normal
    findAll(): Cat[] {
        return this.catsService.findAll();
    }

    @Get(':id') //get por id
    findOne(@Param('id') id: string): Cat | undefined {
        // Se convierte el id que viene como string en la url a número usando number()
        return this.catsService.findOne(Number(id));
    }

    // recibe y guarda el nuevo registro
    @Post()
    create(@Body() createCatDto: CreateCatDto): Cat {
        return this.catsService.create(createCatDto);
    }

    // para actualización del registro
    // se usa ../cat/:id para salir de /cats y cumplir con el /cat/:id 
    @Patch('../cat/:id')
    update(@Param('id') id: string, @Body() updateCatData: UpdateCatDto): Cat {
        return this.catsService.update(Number(id), updateCatData);
    }

    // para eliminar un registro con el id especificado
    @Delete('../cat/:id')
    remove(@Param('id') id: string) {
        return this.catsService.remove(Number(id));
    }
}