import { Category } from 'src/app-modules/categories/entities/category.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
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

  @Column({
    nullable: true,
  })
  photographer: string;

  @Column({
    nullable: true,
  })
  model: string;

  @Column({
    nullable: true,
  })
  description: string;

  @Column()
  linkBefore: string;

  @Column()
  linkAfter: string;

  @Column()
  order: number = 0;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedDate?: Date;
}
