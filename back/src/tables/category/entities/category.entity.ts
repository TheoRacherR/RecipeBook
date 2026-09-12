import { TypeCategoryEnum } from "@enum/TypeCategory.enum";
import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string;

  @Column({type: 'enum', enum: TypeCategoryEnum })
  type: TypeCategoryEnum;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
}
