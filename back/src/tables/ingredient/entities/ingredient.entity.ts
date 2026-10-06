import { Category } from '@category/entities/category.entity';
import { UnityEnum } from '@enum/Unity.enum';
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Ingredient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string;

  @Column({ type: 'enum', enum: UnityEnum })
  unity: UnityEnum;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ------------ RELATIONS ------------
  @ManyToOne(() => Category, (category) => category.ingredient)
  category: Category;
}
