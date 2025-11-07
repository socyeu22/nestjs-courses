import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
//Service quản lý sản phẩm
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  // Lấy tất cả sản phẩm
  async findAll(): Promise<Product[]> {
    return await this.productRepository.find({
      order: { id: 'ASC' },
    });
  }

  // Tìm sản phẩm theo ID
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  // Tạo sản phẩm mới
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return await this.productRepository.save(product);
  }

  // Cập nhật sản phẩm
  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id); // Kiểm tra tồn tại

    // Cập nhật từng field
    Object.assign(product, updateProductDto);

    return await this.productRepository.save(product);
  }

  // XÓA SẢN PHẨM
  async delete(id: number): Promise<{ message: string }> {
    const product = await this.findOne(id); // Kiểm tra tồn tại

    await this.productRepository.remove(product);

    return {
      message: `Product '${product.name}' has been deleted successfully`,
    };
  }
}
/*
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  // LẤY TẤT CẢ SẢN PHẨM
  async findAll(): Promise<Product[]> {
    return await this.productRepository.find({
      order: { id: 'ASC' },
    });
  }

  // LẤY SẢN PHẨM THEO ID
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  // TẠO SẢN PHẨM MỚI
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return await this.productRepository.save(product);
  }

  // CẬP NHẬT SẢN PHẨM
  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id); // Kiểm tra tồn tại

    // Cập nhật từng field
    Object.assign(product, updateProductDto);

    return await this.productRepository.save(product);
  }

  // XÓA SẢN PHẨM
  async delete(id: number): Promise<{ message: string }> {
    const product = await this.findOne(id); // Kiểm tra tồn tại

    await this.productRepository.remove(product);

    return {
      message: `Product '${product.name}' has been deleted successfully`,
    };
  }
}
*/
