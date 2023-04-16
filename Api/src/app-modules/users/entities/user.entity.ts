import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// TODO: Add createdAt, updatedAt to other tables
@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  identity: string;

  // @Column()
  // createdAt: string;

  // @Column()
  // updatedAt: string;

  @Column()
  login: string;

  @Column()
  hashedPassword: string;

  @Column({
    nullable: true,
  })
  hashedRefreshToken?: string;
}
