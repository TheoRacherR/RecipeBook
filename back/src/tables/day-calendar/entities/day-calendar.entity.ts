import { Recipe } from "@recipe/entities/recipe.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class DayCalendar {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  date: Date

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Recipe, (recipeLunch) => recipeLunch.dayLunch, { eager: true })
  recipeLunch?: Recipe;

  @ManyToOne(() => Recipe, (recipeEvening) => recipeEvening.dayEvening, { eager: true })
  recipeEvening?: Recipe;
}
