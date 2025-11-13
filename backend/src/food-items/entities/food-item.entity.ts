import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Kitchen } from '../../kitchens/entities/kitchen.entity';

export enum FoodCategory {
  APPETIZER = 'appetizer',
  MAIN_COURSE = 'main_course',
  DESSERT = 'dessert',
  BEVERAGE = 'beverage',
  SNACK = 'snack',
}

@Entity('food_items')
export class FoodItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ nullable: true })
  image: string;

  @Column({
    type: 'enum',
    enum: FoodCategory,
    default: FoodCategory.MAIN_COURSE,
  })
  category: FoodCategory;

  @Column({ default: true })
  isAvailable: boolean;

  @Column({ default: true })
  isVegetarian: boolean;

  @Column({ type: 'simple-array', nullable: true })
  allergens: string[];

  @Column({ type: 'int', default: 0 })
  preparationTime: number; // in minutes

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Kitchen, (kitchen) => kitchen.foodItems)
  kitchen: Kitchen;

  @Column()
  kitchenId: string;
}
