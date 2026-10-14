import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ingredient } from '@ingredient/entities/ingredient.entity';
import { Like, Repository } from 'typeorm';
import { ReturnMessageTypeDto } from '@models/global.dto';
import {
  outputCreationIngredientMessage,
  outputRemoveIngredient,
} from '@/mock/ingredient.mock';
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
  ): Promise<ReturnMessageTypeDto> => {
    await this.ingredientRepository.insert(createIngredientDto);
    return { message: outputCreationIngredientMessage.message };
  };

  findAllByText = async (text: string): Promise<TypeIngredientDto[]> => {
    return await this.ingredientRepository.find({
      where: [
        { nom: Like(`%${text}%`) || Like(`${text}%`) || Like(`%${text}`) },
        {
          category: {
            nom: Like(`%${text}%`) || Like(`${text}%`) || Like(`%${text}`),
          },
        },
      ],
    });
  };

  remove = async (id: string): Promise<ReturnMessageTypeDto> => {
    await this.ingredientRepository.delete(id);
    return outputRemoveIngredient(id);
  };
}
