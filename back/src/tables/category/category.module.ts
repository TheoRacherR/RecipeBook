import { Module } from '@nestjs/common';
import { CategoryService } from '@category/category.service';
import { CategoryController } from '@category/category.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from '@category/entities/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService],
})
export class CategoryModule {}
