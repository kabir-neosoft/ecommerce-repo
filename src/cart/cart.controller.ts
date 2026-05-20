import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger'; // Imported Swagger decorators
import { CartService } from './cart.service';
import { CreateCartItemDto } from './dto/cart-item.dto';
import { CartItem } from './cart.entity';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@ApiTags('Cart')
@ApiBearerAuth('token')
@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @UseGuards(JwtAuthGuard)
  @Post('addItem')
  @ApiOperation({ summary: 'Add an item to the cart' })
  @ApiResponse({
    status: 201,
    description: 'Item successfully added to cart.',
    type: CartItem,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async addItem(
    @Body() createCartItemDto: CreateCartItemDto,
  ): Promise<CartItem> {
    console.log(createCartItemDto);
    return this.cartService.addToCart(createCartItemDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':userId')
  @ApiOperation({ summary: 'Get all cart items for a specific user' })
  @ApiParam({ name: 'userId', type: 'number', description: 'ID of the user' })
  @ApiResponse({
    status: 200,
    description: 'Return all cart items.',
    type: [CartItem],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async getCartByUser(@CurrentUser('id') userId: number): Promise<CartItem[]> {
    return this.cartService.getCartByUser(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('increment/:userId/:productId')
  @ApiOperation({ summary: 'Increment the quantity of an item in the cart' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiParam({ name: 'productId', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Quantity incremented successfully.',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async incrementItem(
    @Param('userId') userId: number,
    @Param('productId') productId: number,
  ) {
    return this.cartService.incrementItem(userId, productId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('decrement/:userId/:productId')
  @ApiOperation({ summary: 'Decrement the quantity of an item in the cart' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiParam({ name: 'productId', type: 'number' })
  @ApiResponse({
    status: 200,
    description: 'Quantity decremented successfully.',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async decrementItem(
    @Param('userId') userId: number,
    @Param('productId') productId: number,
  ) {
    return this.cartService.decrementItem(userId, productId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('remove/:userId/:productId')
  @ApiOperation({ summary: 'Remove a specific item from the cart entirely' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiParam({ name: 'productId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Item removed from cart.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async removeItem(
    @Param('userId') userId: number,
    @Param('productId') productId: number,
  ) {
    return this.cartService.removeItem(userId, productId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('clear/:userId')
  @ApiOperation({ summary: "Clear all items from a user's cart" })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Cart cleared successfully.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async clearCart(@Param('userId') userId: number) {
    return this.cartService.clearCart(userId);
  }
}
