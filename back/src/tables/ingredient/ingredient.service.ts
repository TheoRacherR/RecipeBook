import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ingredient } from '@ingredient/entities/ingredient.entity';
import { Like, Repository, ILike } from 'typeorm';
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

  findAll = async (): Promise<TypeIngredientDto[]> => {
    return await this.ingredientRepository.find(); 
  };

  findAllByText = async (text: string): Promise<TypeIngredientDto[]> => {
    return await this.ingredientRepository.find({
      where: [
        { nom: ILike(`%${text.toLowerCase()}%`) || ILike(`${text.toLowerCase()}%`) || ILike(`%${text.toLowerCase()}`) },
        {
          category: {
            nom: ILike(`%${text.toLowerCase()}%`) || ILike(`${text.toLowerCase()}%`) || ILike(`%${text.toLowerCase()}`),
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
