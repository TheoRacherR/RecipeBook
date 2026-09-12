import { DifficulteEnum } from "@enum/Difficulte.enum";
import { Category } from "@category/entities/category.entity";
import { UnityEnum } from "@enum/Unity.enum";
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Tag } from "@tag/entities/tag.entity";
import { DayCalendar } from "@day-calendar/entities/day-calendar.entity";

@Entity()
export class Recipe {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string;

  @Column()
  description: string;

  @Column()
  nombrePersonne: number;

  @Column()
  tempsPreparation: number;

  @Column()
  tempsCuisson: number;

  @Column({ type: 'enum', enum: DifficulteEnum })
  difficulte: DifficulteEnum;

  @Column({ type: 'enum', enum: UnityEnum })
  unity: UnityEnum;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToMany(() => Category)
  @JoinTable()
  category: Category[];

  @OneToMany(() => Tag, (tags) => tags.recipe)
  tags: Tag[];

  @OneToMany(() => DayCalendar, (day) => day.recipeLunch)
  dayLunch: DayCalendar[];

  @OneToMany(() => DayCalendar, (day) => day.recipeEvening)
  dayEvening: DayCalendar[];
}
