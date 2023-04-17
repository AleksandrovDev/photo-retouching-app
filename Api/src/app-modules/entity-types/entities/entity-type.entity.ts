import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class EntityType {
  @PrimaryGeneratedColumn('uuid')
  identity: string;

  @Column()
  id: string;

  @Column()
  name: string;

  @Column()
  namePlural: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedDate?: Date;
}
