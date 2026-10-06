import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '@category/entities/category.entity';
import { In, Repository } from 'typeorm';
import { TypeCategoryDto } from '@category/dto/type-category.dto';
import { stringify } from 'querystring';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  findAllLimitedType = async (): Promise<TypeCategoryDto[]> => {
    return await this.categoryRepository.find({
      select: {
        id: true,
        nom: true,
        type: true,
      }
    });
  };

  findAllByIds = async (ids: string[]): Promise<TypeCategoryDto[]> => {
    return await this.categoryRepository.find({
      select: {
        id: true,
        nom: true,
        type: true,
      },
      where: { id: In(ids) } },
    );
  };
}
