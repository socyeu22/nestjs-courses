import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // LẤY TẤT CẢ CATEGORIES
  async findAll(): Promise<Category[]> {
    return await this.categoryRepository.find({
      relations: ['products'], // Include products trong response
      order: { id: 'ASC' },
    });
  }

  // LẤY CATEGORY THEO ID
  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: ['products'], // Include products
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  // TẠO CATEGORY MỚI
  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoryRepository.create(createCategoryDto);
    return await this.categoryRepository.save(category);
  }

  // CẬP NHẬT CATEGORY
  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findOne(id); // Kiểm tra tồn tại

    Object.assign(category, updateCategoryDto);

    return await this.categoryRepository.save(category);
  }

  // XÓA CATEGORY
  async delete(id: number): Promise<{ message: string }> {
    const category = await this.findOne(id); // Kiểm tra tồn tại

    await this.categoryRepository.remove(category);

    return {
      message: `Category '${category.name}' has been deleted successfully`,
    };
  }
}
