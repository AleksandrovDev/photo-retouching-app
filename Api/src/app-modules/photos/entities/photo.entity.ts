import { Category } from 'src/app-modules/categories/entities/category.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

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
  photographer: string;

  @Column()
  model: string;

  @Column({
    nullable: true,
  })
  description: string;

  @Column()
  linkBefore: string;

  @Column()
  linkAfter: string;
}
