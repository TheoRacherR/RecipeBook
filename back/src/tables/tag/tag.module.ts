import { Module } from '@nestjs/common';
import { TagService } from '@tag/tag.service';
import { TagController } from '@tag/tag.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tag } from '@tag/entities/tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tag])],
  controllers: [TagController],
  providers: [TagService],
  exports: [TagService],
})
export class TagModule {}
