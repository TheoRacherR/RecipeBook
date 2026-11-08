import { UnityEnum } from "@enum/Unity.enum";
import { Ingredient } from "@ingredient/entities/ingredient.entity";
import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class IngredientRecipe {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  quantity: number;

  @Column({ type: 'enum', enum: UnityEnum })
  unity: UnityEnum;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Ingredient, (ingredient) => ingredient.ingredientRecipe, { eager: true })
  ingredient: Ingredient;

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredientRecipe)
  recipe: Recipe;
}
