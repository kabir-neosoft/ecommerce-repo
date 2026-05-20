import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Products')
export class Product {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ type: 'nvarchar', length: 250 })
  name: string;

  @Column({ type: 'nvarchar', length: 100 })
  category: string;

  @Column({ type: 'nvarchar', length: 100 })
  color: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'int' })
  originalPrice: number;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'ntext' })
  image: string;
}
