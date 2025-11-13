import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kitchen } from './entities/kitchen.entity';
import { CreateKitchenDto } from './dto/create-kitchen.dto';
import { UpdateKitchenDto } from './dto/update-kitchen.dto';

@Injectable()
export class KitchensService {
  constructor(
    @InjectRepository(Kitchen)
    private kitchensRepository: Repository<Kitchen>,
  ) {}

  async create(ownerId: string, createKitchenDto: CreateKitchenDto): Promise<Kitchen> {
    const kitchen = this.kitchensRepository.create({
      ...createKitchenDto,
      ownerId,
    });
    return this.kitchensRepository.save(kitchen);
  }

  async findAll(): Promise<Kitchen[]> {
    return this.kitchensRepository.find({
      where: { isActive: true },
      relations: ['foodItems'],
    });
  }

  async findOne(id: string): Promise<Kitchen> {
    const kitchen = await this.kitchensRepository.findOne({
      where: { id },
      relations: ['foodItems', 'owner'],
    });

    if (!kitchen) {
      throw new NotFoundException('Kitchen not found');
    }

    return kitchen;
  }

  async findByOwner(ownerId: string): Promise<Kitchen[]> {
    return this.kitchensRepository.find({
      where: { ownerId },
      relations: ['foodItems'],
    });
  }

  async update(
    id: string,
    ownerId: string,
    updateKitchenDto: UpdateKitchenDto,
  ): Promise<Kitchen> {
    const kitchen = await this.findOne(id);

    if (kitchen.ownerId !== ownerId) {
      throw new ForbiddenException('You do not have permission to update this kitchen');
    }

    await this.kitchensRepository.update(id, updateKitchenDto);
    return this.findOne(id);
  }

  async remove(id: string, ownerId: string): Promise<void> {
    const kitchen = await this.findOne(id);

    if (kitchen.ownerId !== ownerId) {
      throw new ForbiddenException('You do not have permission to delete this kitchen');
    }

    await this.kitchensRepository.delete(id);
  }
}
