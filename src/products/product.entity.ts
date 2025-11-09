import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Category } from '../categories/category.entity';

@Entity('products') // Tên bảng trong database
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // QUAN HỆ: Nhiều products thuộc về một category
  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: 'SET NULL',
    nullable: true, // ← QUAN TRỌNG: Cho phép null
  })
  @JoinColumn({ name: 'category_id' })
  category: Category | null; // ← CHO PHÉP NULL

  @Column({ name: 'category_id', nullable: true })
  categoryId: number | null; // ← CHO PHÉP NULL
}
