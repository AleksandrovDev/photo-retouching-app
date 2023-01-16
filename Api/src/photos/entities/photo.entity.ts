import { Category } from 'src/categories/entities/category.entity';
import {
  Column,
  Entity,
  IsNull,
  JoinTable,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Photo {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'user_id',
  })
  id: string;

  @Column()
  name: string;

  @ManyToOne(() => Category, (category) => category.photos)
  category: Category;

  @Column()
  description: string;

  @Column({
    nullable: true,
  })
  linkBefore: string;

  @Column({
    nullable: true,
  })
  linkAfter: string;
}
