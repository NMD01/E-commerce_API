import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: number;

  @Column({
    length: 63,
  })
  name!: string;

  @Column({
    length: 127,
    unique: true,
  })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'date',
    nullable: true,
  })
  birthAt!: string;

  @CreateDateColumn()
  createdAt!: string;

  @UpdateDateColumn()
  updateAt!: string;

  @Column({ default: false })
  forcedLogout!: boolean;

  @Column({
    enum: [1, 2],
  })
  role!: number;
}
