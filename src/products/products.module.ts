import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product } from './product.entity';
import { Category } from '../categories/category.entity'; // ← THÊM IMPORT
import { CategoriesModule } from '../categories/categories.module'; // ← THÊM IMPORT

@Module({
  imports: [
    TypeOrmModule.forFeature([Product, Category]), // ← THÊM CATEGORY
    CategoriesModule, // ← IMPORT CATEGORIES MODULE
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
