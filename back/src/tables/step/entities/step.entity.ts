import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Step {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  order: number;

  @Column()
  description: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Recipe, (recipe) => recipe.step)
  recipe: Recipe;
}
