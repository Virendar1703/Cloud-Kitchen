import { IsString, IsNumber, IsEnum, IsOptional, IsBoolean, IsArray } from 'class-validator';
import { FoodCategory } from '../entities/food-item.entity';

export class CreateFoodItemDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsNumber()
  quantity: number;

  @IsString()
  kitchenId: string;

  @IsOptional()
  @IsEnum(FoodCategory)
  category?: FoodCategory;

  @IsOptional()
  @IsBoolean()
  isVegetarian?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allergens?: string[];

  @IsOptional()
  @IsNumber()
  preparationTime?: number;
}
