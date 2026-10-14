 import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Tag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Recipe, (recipe) => recipe.tags)
  recipe: Recipe;
}
