import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from '@tag/entities/tag.entity';
import { Repository } from 'typeorm';
import { ReturnMessageTypeDto } from '@models/global.dto';
import { outputRemoveTag } from '@/mock/tag.mock';
import { CreateTagDto } from '@tag/dto/create-tag.dto';

@Injectable()
export class TagService {
  constructor(
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
  ) {}

  create = async (createTagDto: CreateTagDto): Promise<CreateTagDto & Tag> => {
    const creation = await this.tagRepository.save(createTagDto);
    return creation;
  };

  remove = async (id: string): Promise<ReturnMessageTypeDto> => {
    await this.tagRepository.delete(id);
    return outputRemoveTag(id);
  };
}
