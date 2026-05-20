import { Entity, Column, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity('CartItems')
export class CartItem {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ type: 'int' })
  productId: number;

  @Column({ type: 'varchar', length: 250 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  category: string;

  @Column({ type: 'varchar', length: 100 })
  color: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'int', name: 'originalPrice' })
  originalPrice: number;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'ntext' })
  image: string;

  @Column({ type: 'int' })
  userId: number;
}
