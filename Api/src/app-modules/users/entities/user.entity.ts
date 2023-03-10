import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  identity: string = '';

  @Column()
  login: string = ''

  @Column()
  password: string = '';
}
