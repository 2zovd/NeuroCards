// src/cards/entities/card.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Deck } from '../../decks/entities/deck.entity';

@Entity('cards')
@Index(['deckId', 'dueDate'])
export class Card {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  front: string;

  @Column({ type: 'text' })
  back: string;

  @Column({ name: 'deck_id' })
  deckId: string;

  @ManyToOne(() => Deck, (deck) => deck.cards)
  @JoinColumn({ name: 'deck_id' })
  deck: Deck;

  // Логика SM-2
  @Column({ name: 'due_date', type: 'timestamp with time zone' })
  dueDate: Date;

  @Column({ type: 'integer', default: 0 })
  interval: number;

  @Column({ type: 'float', default: 2.5 })
  easeFactor: number;

  @Column({ type: 'integer', default: 0 })
  repetitions: number;
}
