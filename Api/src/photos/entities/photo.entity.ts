import { Column, Entity, IsNull, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Photo {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'user_id',
  })
  id: number;

  @Column()
  name: string;

  @Column()
  categoryId: string;

  @Column()
  description: string;

  @Column({
    nullable: true,
  })
  linkBefore: string;

  @Column(
    {
      nullable: true,
    }
  )
  linkAfter: string;
}
