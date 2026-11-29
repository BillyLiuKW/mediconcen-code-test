import { Entity, Column, PrimaryGeneratedColumn, Unique, Index } from 'typeorm';

@Entity('records')
@Unique(['id1', 'id2'])
export class Record {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  @Index()
  id1: string;

  @Column({ type: 'varchar', length: 255 })
  @Index()
  id2: string;

  @Column({ type: 'varchar', length: 36, name: 'userID' })
  userID: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}