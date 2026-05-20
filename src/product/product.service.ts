import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productRepo.find();
  }

  async searchProducts(search: string): Promise<Product[]> {
    if (!search || !search.trim()) {
      return this.productRepo.find();
    }

    return this.productRepo
      .createQueryBuilder('product')
      .where('product.name LIKE :search', { search: `%${search}%` })
      .orWhere('product.category LIKE :search', { search: `%${search}%` })
      .orWhere('product.color LIKE :search', { search: `%${search}%` })
      .getMany();
  }
}
