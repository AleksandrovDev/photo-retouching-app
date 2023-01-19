import { Category } from 'src/app-modules/categories/entities/category.entity';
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
  @PrimaryGeneratedColumn('uuid')
  identity: string;

  @Column()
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
