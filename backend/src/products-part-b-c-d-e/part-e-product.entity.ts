// Part E2: Product entity. An entity is a class that TypeORM turns
// into a database table: each field below becomes a column, and
// each saved product becomes one row. ProductsService (Part E3)
// saves and reads these rows through Repository<Product>.
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users-part-e/part-e-user.entity';

// Part E2: @Entity marks this class as a database table.
@Entity()
export class Product {
  // Primary key: the database generates 1, 2, 3... automatically.
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('float')
  price: number;

  @Column()
  category: string;

  // Part E2 relationship: MANY products belong to ONE user (seller).
  // This is the other side of @OneToMany in the User entity, and
  // TypeORM stores the seller id on each product row.
  @ManyToOne(() => User, (user) => user.products)
  user: User;
}
