import { Deck } from '../../decks/entities/deck.entity';
export declare class Card {
    id: string;
    front: string;
    back: string;
    deckId: string;
    deck: Deck;
    dueDate: Date;
    interval: number;
    easeFactor: number;
    repetitions: number;
}
