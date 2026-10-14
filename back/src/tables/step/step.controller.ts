import { Controller, Param, Delete, HttpStatus, HttpException } from '@nestjs/common';
import { StepService } from '@step/step.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { outputRemoveStep } from '@/mock/step.mock';
import { ReturnMessageTypeDto } from '@models/global.dto';

@Controller('step')
export class StepController {
  constructor(private readonly stepService: StepService) {}

  @Delete(':id')
  @ApiOperation({ summary: 'Suppression d\'une étape' })
  @ApiResponse({ status: 200, description: outputRemoveStep('uuid').message, type: ReturnMessageTypeDto })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  remove(@Param('id') id: string) {
    try {
      return this.stepService.remove(id);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
