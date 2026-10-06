import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ingredient } from '@ingredient/entities/ingredient.entity';
import { Repository } from 'typeorm';
import { ReturnMessageType } from '@models/Global.model';
import { outputCreationIngredientMessage, outputRemoveIngredient } from '@/mock/ingredient.mock';
import { TypeIngredientDto } from '@ingredient/dto/type-ingredient.dto';
import { CreateIngredientDto } from '@ingredient/dto/create-ingredient.dto';

@Injectable()
export class IngredientService {
  constructor(
    @InjectRepository(Ingredient)
    private ingredientRepository: Repository<Ingredient>,
  ) {}

  create = async (
    createIngredientDto: CreateIngredientDto,
  ): Promise<ReturnMessageType> => {
    await this.ingredientRepository.insert(createIngredientDto);
    return { message: outputCreationIngredientMessage.message };
  };

  findAll = async (): Promise<TypeIngredientDto[]> => {
    return await this.ingredientRepository.find({
      select: {
        id: true,
        nom: true,
        unity: true,
        category: true,
      }
    });
  };

  remove = async (id: string): Promise<ReturnMessageType> => {
    await this.ingredientRepository.delete(id);
    return outputRemoveIngredient(id);
  };
}
