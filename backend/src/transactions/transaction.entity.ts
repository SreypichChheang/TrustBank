import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm'

@Entity()
export class Transaction {

  @PrimaryGeneratedColumn()
  id: number

  @Column()
  type: string

  @Column()
  amount: number

  @Column()
  description: string
}