// src/cart/dto/create-cart-item.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsUrl,
  Min,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; // Imported ApiProperty

export class CreateCartItemDto {
  @ApiProperty({
    example: 101,
    description: 'The unique identifier of the product',
  })
  @IsInt()
  productId: number;

  @ApiProperty({
    example: 'Wireless Headphones',
    description: 'Name of the product',
    maxLength: 250,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  name: string;

  @ApiProperty({
    example: 'Electronics',
    description: 'Product category',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  category: string;

  @ApiProperty({
    example: 'Matte Black',
    description: 'Selected color option',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  color: string;

  @ApiProperty({
    example: 99,
    description: 'Current sale price of the item in cents/dollars',
  })
  @IsInt()
  price: number;

  @ApiProperty({
    example: 129,
    description: 'Original retail price before discounts',
  })
  @IsInt()
  originalPrice: number;

  @ApiProperty({
    example: 1,
    description: 'Quantity of the item being added',
    minimum: 1,
    default: 1,
  })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({
    example: 'https://example.com/images/headphones.jpg',
    description: 'URL or path string to the product display image',
  })
  @IsString()
  @IsNotEmpty()
  image: string;

  @ApiProperty({
    example: 42,
    description: 'The ID of the user who owns this cart',
  })
  @IsInt()
  @IsNotEmpty()
  userId: number;
}
