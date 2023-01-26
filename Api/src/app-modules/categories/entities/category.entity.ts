import { Photo } from 'src/app-modules/photos/entities/photo.entity';
import { Column, DeleteDateColumn, Entity, JoinTable, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  identity: string;

  @Column()
  id: string;

  @Column()
  name: string;

  @DeleteDateColumn()
  deletedDate?: Date

  @OneToMany(() => Photo, photo => photo.category, {
    onDelete: 'SET NULL',
  })
  photos: Photo[];
}
