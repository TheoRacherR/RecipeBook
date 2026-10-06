import { TypeCategoryEnum } from "@enum/TypeCategory.enum";
import { Ingredient } from "@ingredient/entities/ingredient.entity";
import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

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
  @OneToMany(() => Ingredient, (ingredient) => ingredient.category)
  ingredient: Ingredient[];
}
