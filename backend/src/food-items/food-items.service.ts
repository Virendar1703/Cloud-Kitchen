import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodItem } from './entities/food-item.entity';
import { CreateFoodItemDto } from './dto/create-food-item.dto';
import { UpdateFoodItemDto } from './dto/update-food-item.dto';

@Injectable()
export class FoodItemsService {
  constructor(
    @InjectRepository(FoodItem)
    private foodItemsRepository: Repository<FoodItem>,
  ) {}

  async create(createFoodItemDto: CreateFoodItemDto): Promise<FoodItem> {
    const foodItem = this.foodItemsRepository.create(createFoodItemDto);
    return this.foodItemsRepository.save(foodItem);
  }

  async findAll(): Promise<FoodItem[]> {
    return this.foodItemsRepository.find({
      where: { isAvailable: true },
      relations: ['kitchen'],
    });
  }

  async findByKitchen(kitchenId: string): Promise<FoodItem[]> {
    return this.foodItemsRepository.find({
      where: { kitchenId },
      relations: ['kitchen'],
    });
  }

  async findOne(id: string): Promise<FoodItem> {
    const foodItem = await this.foodItemsRepository.findOne({
      where: { id },
      relations: ['kitchen'],
    });

    if (!foodItem) {
      throw new NotFoundException('Food item not found');
    }

    return foodItem;
  }

  async update(id: string, updateFoodItemDto: UpdateFoodItemDto): Promise<FoodItem> {
    await this.foodItemsRepository.update(id, updateFoodItemDto);
    return this.findOne(id);
  }

  async updateImage(id: string, imagePath: string): Promise<FoodItem> {
    await this.foodItemsRepository.update(id, { image: imagePath });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.foodItemsRepository.delete(id);
  }
}
