import { Controller, Param, Delete, HttpStatus, HttpException } from '@nestjs/common';
import { TagService } from '@tag/tag.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { outputRemoveTag } from '@/mock/tag.mock';
import { ReturnMessageTypeDto } from '@models/global.dto';

@Controller('tag')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Delete(':id')
  @ApiOperation({ summary: 'Suppression d\'un tag' })
  @ApiResponse({ status: 200, description: outputRemoveTag('uuid').message, type: ReturnMessageTypeDto })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  remove(@Param('id') id: string) {
    try {
      return this.tagService.remove(id);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
