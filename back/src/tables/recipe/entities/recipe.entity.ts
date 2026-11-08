import { DifficulteEnum } from '@enum/Difficulte.enum';
import { Category } from '@category/entities/category.entity';
import { UnityEnum } from '@enum/Unity.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Tag } from '@tag/entities/tag.entity';
import { DayCalendar } from '@day-calendar/entities/day-calendar.entity';
import { Ingredient } from '@ingredient/entities/ingredient.entity';
import { Step } from '@/tables/step/entities/step.entity';
import { Min } from '@nestjs/class-validator';
import { IngredientRecipe } from '@ingredient-recipe/entities/ingredient-recipe.entity';

@Entity()
export class Recipe {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string;

  @Column()
  description: string;

  @Column()
  @Min(1)
  numberPeople: number;

  @Column()
  @Min(1)
  preparationTime: number;

  @Column()
  @Min(1)
  cookingTime: number;

  @Column({ type: 'enum', enum: DifficulteEnum })
  difficulty: DifficulteEnum;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToMany(() => Category, { eager: true, cascade: false })
  @JoinTable({ name: 'category_id' })
  category: Category[];

  @OneToMany(() => IngredientRecipe, (ingredientRecipe) => ingredientRecipe.recipe, { eager: true })
  ingredientRecipe: IngredientRecipe[];

  @OneToMany(() => Tag, (tags) => tags.recipe, { eager: true, cascade: ["remove"] })
  tags: Tag[];

  @OneToMany(() => DayCalendar, (day) => day.recipeLunch)
  dayLunch: DayCalendar[];

  @OneToMany(() => DayCalendar, (day) => day.recipeEvening)
  dayEvening: DayCalendar[];

  @OneToMany(() => Step, (step) => step.recipe, { eager: true, cascade: ['remove'] })
  step: Step[];
}
