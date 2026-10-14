import { outputRemoveStep } from '@/mock/step.mock';
import { ReturnMessageTypeDto } from '@models/global.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Step } from '@step/entities/step.entity';
import { Repository } from 'typeorm';
import { CreateStepDto } from '@step/dto/create-step.dto';

@Injectable()
export class StepService {
  constructor(
    @InjectRepository(Step)
    private stepRepository: Repository<Step>,
  ) {}

  create = async (
    createStepDto: CreateStepDto,
  ): Promise<CreateStepDto & Step> => {
    return await this.stepRepository.save(createStepDto);
  };

  remove = async (id: string): Promise<ReturnMessageTypeDto> => {
    await this.stepRepository.delete(id);
    return outputRemoveStep(id);
  };
}
