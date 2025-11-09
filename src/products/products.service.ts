import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Category } from '../categories/category.entity'; // ← THÊM IMPORT CATEGORY ENTITY

@Injectable()
//Service quản lý sản phẩm
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(Category) // ← THÊM INJECT CATEGORY REPOSITORY
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // Lấy tất cả sản phẩm
  async findAll(): Promise<Product[]> {
    return await this.productRepository.find({
      relations: ['category'], // ← THÊM RELATION ĐỂ LẤY CATEGORY
      order: { id: 'ASC' },
    });
  }

  // Tìm sản phẩm theo ID
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category'], // ← THÊM RELATION
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  // Tạo sản phẩm mới
  async create(createProductDto: CreateProductDto): Promise<Product> {
    let category: Category | null = null;

    // Nếu có categoryId, tìm category tương ứng
    if (createProductDto.categoryId) {
      category = await this.categoryRepository.findOne({
        where: { id: createProductDto.categoryId },
      });

      if (!category) {
        throw new NotFoundException(
          `Category with ID ${createProductDto.categoryId} not found`,
        );
      }
    }

    const product = this.productRepository.create({
      ...createProductDto,
      category, // Có thể là Category object hoặc null
    });

    return await this.productRepository.save(product);
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id);

    // Xử lý category nếu có categoryId trong update
    if (updateProductDto.categoryId !== undefined) {
      let category: Category | null = null;

      if (updateProductDto.categoryId) {
        category = await this.categoryRepository.findOne({
          where: { id: updateProductDto.categoryId },
        });

        if (!category) {
          throw new NotFoundException(
            `Category with ID ${updateProductDto.categoryId} not found`,
          );
        }
      }
      // Nếu categoryId là null hoặc 0, set category = null
      // Điều này cho phép xóa quan hệ category khỏi product
      product.category = category;

      // Xóa categoryId khỏi DTO để không bị ghi đè bởi Object.assign
      delete updateProductDto.categoryId;
    }

    Object.assign(product, updateProductDto);
    return await this.productRepository.save(product);
  }

  // XÓA SẢN PHẨM
  async delete(id: number): Promise<{ message: string }> {
    const product = await this.findOne(id);

    await this.productRepository.remove(product);

    return {
      message: `Product '${product.name}' has been deleted successfully`,
    };
  }
}
