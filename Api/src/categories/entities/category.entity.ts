import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  identity: string;

  @Column()
  id: string;

  @Column()
  name: string;

  @DeleteDateColumn()
  deletedDate: Date
}
