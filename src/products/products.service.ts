import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
//Service quản lý sản phẩm
export class ProductsService {
  //Dữ liệu sản phẩm
  private products: Product[] = [
    { id: 1, name: 'Lapton', price: 50, description: 'May tinh xach tay' },
    { id: 2, name: 'Tablet', price: 20, description: 'May tinh bang' },
    {
      id: 3,
      name: 'Smartphone',
      price: 10,
      description: 'Dien thoai thong minh',
    },
  ];
  // Lấy tất cả sản phẩm
  findAll(): Product[] {
    return this.products;
  }

  // Tìm sản phẩm theo ID
  findOne(id: number): Product {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  // Tạo sản phẩm mới
  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.generateId(),
      ...createProductDto,
    };
    this.products.push(newProduct);
    return newProduct;
  }
  // Cập nhật sản phẩm
  update(id: number, updateProductDto: UpdateProductDto): Product {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (productIndex === -1) {
      throw new NotFoundException('Product with ID ${id} not found');
    }

    this.products[productIndex] = {
      ...this.products[productIndex],
      ...updateProductDto,
    };

    return this.products[productIndex];
  }

  // Tạo ID mới cho sản phẩm
  private generateId(): number {
    const maxId = Math.max(...this.products.map((product) => product.id));
    return maxId + 1;
  }
}
