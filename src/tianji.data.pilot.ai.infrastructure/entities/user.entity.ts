import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('users')
export class UserEntity extends BaseEntity {
  @PrimaryGeneratedColumn('increment', { type: 'bigint', name: 'id' })
  id!: number;

  @Column({ length: 100, name: 'user_name' })
  username!: string;

  @Column({ length: 200, unique: true, name: 'email' })
  email!: string;
}
