import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class EntityType {
  @PrimaryGeneratedColumn('uuid')
  identity: string

  @Column()
  id: string

  @Column()
  name: string

  @Column()
  namePlural: string
}
