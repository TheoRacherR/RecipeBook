import { Module } from '@nestjs/common';
import { StepService } from '@step/step.service';
import { StepController } from '@step/step.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Step } from '@step/entities/step.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Step])],
  controllers: [StepController],
  providers: [StepService],
  exports: [StepService],
})
export class StepModule {}
