// Part E2: Product entity. Each product belongs to one user.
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

  @ManyToOne(() => User, (user) => user.products)
  user: User;
}
