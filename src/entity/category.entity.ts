import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ProductEntity } from './product.entity';

@Entity('category')
export class CategoryEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    length: 63,
  })
  name!: string;

  @Column()
  description!: string;

  @CreateDateColumn()
  createdAt!: string;

  @UpdateDateColumn()
  updateAt!: string;

  @OneToMany(() => ProductEntity, (product) => product.category)
  products!: ProductEntity[];
}
