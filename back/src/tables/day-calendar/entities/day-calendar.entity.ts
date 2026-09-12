import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class DayCalendar {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  date: Date
  
  // @Column()
  // recipeLunch: Recipe;

  // @Column()
  // recipeEvening: Recipe;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Recipe, (recipeLunch) => recipeLunch.dayLunch)
  recipeLunch: Recipe;

  @ManyToOne(() => Recipe, (recipeEvening) => recipeEvening.dayEvening)
  recipeEvening: Recipe;
}
