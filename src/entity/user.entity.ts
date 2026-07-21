import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserRole } from '../user/enum/userRole';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class UserEntity {
  @ApiProperty({
    description: 'ID único do usuário (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({
    description: 'Nome do usuário',
    example: 'João Silva',
  })
  @Column({
    length: 63,
  })
  name!: string;

  @ApiProperty({
    description: 'Email do usuário (único)',
    example: 'joao@email.com',
  })
  @Column({
    length: 127,
    unique: true,
  })
  email!: string;

  @ApiProperty({
    description: 'Senha do usuário (hash)',
    example: '$2b$10$...',
  })
  @Column()
  password!: string;

  @ApiProperty({
    description: 'Data de nascimento',
    example: '1990-01-01',
    nullable: true,
  })
  @Column({
    type: 'date',
    nullable: true,
  })
  birthAt!: string;

  @ApiProperty({
    description: 'Data de criação do usuário',
    example: '2024-01-01T10:00:00.000Z',
  })
  @CreateDateColumn()
  createdAt!: string;

  @ApiProperty({
    description: 'Data da última atualização',
    example: '2024-01-01T10:00:00.000Z',
  })
  @UpdateDateColumn()
  updateAt!: string;

  @ApiProperty({
    description: 'Forçar logout do usuário',
    example: false,
  })
  @Column({ default: false })
  forcedLogout!: boolean;

  @ApiProperty({
    description: 'Role do usuário',
    enum: UserRole,
    example: UserRole.USER,
  })
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role!: UserRole;
}
