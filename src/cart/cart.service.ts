import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CartItem } from './cart.entity';
import { Repository } from 'typeorm';
import { CreateCartItemDto } from './dto/cart-item.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem) private cartRepo: Repository<CartItem>,
  ) {}

  async addToCart(createCartItemDto: CreateCartItemDto): Promise<CartItem> {
    const existingItem = await this.cartRepo.findOne({
      where: {
        userId: createCartItemDto.userId,
        productId: createCartItemDto.productId,
      },
    });

    if (existingItem) {
      existingItem.quantity += createCartItemDto.quantity;
      return await this.cartRepo.save(existingItem);
    }

    const cartItem = this.cartRepo.create({
      ...createCartItemDto,
    });

    return await this.cartRepo.save(cartItem);
  }

  async getCartByUser(userId: number): Promise<CartItem[]> {
    return await this.cartRepo.find({
      where: { userId },
    });
  }

  async incrementItem(userId: number, productId: number): Promise<CartItem> {
    const item = await this.cartRepo.findOne({
      where: { userId, productId },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    item.quantity += 1;
    return await this.cartRepo.save(item);
  }

  async decrementItem(
    userId: number,
    productId: number,
  ): Promise<CartItem | { message: string }> {
    const item = await this.cartRepo.findOne({
      where: { userId, productId },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    if (item.quantity <= 1) {
      await this.cartRepo.remove(item);
      return { message: 'Item removed from cart' };
    }

    item.quantity -= 1;
    return await this.cartRepo.save(item);
  }

  async removeItem(
    userId: number,
    productId: number,
  ): Promise<{ message: string }> {
    const item = await this.cartRepo.findOne({
      where: { userId, productId },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    await this.cartRepo.remove(item);
    return { message: 'Item removed from cart' };
  }

  async clearCart(userId: number): Promise<{ message: string }> {
    await this.cartRepo
      .createQueryBuilder()
      .delete()
      .from(CartItem)
      .where('userId = :userId', { userId })
      .execute();

    return { message: 'Cart cleared successfully' };
  }
}
