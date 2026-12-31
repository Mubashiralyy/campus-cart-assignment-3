// Part E2: Product entity. This class becomes the product table
// in PostgreSQL. Each field is one column.
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users-part-e/part-e-user.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('float')
  price: number;

  @Column()
  category: string;

  // Part E2: many products belong to one user (seller).
  @ManyToOne(() => User, (user) => user.products)
  user: User;
}
