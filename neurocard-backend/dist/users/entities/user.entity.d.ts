import { Deck } from '../../decks/entities/deck.entity';
export declare class User {
    id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    decks: Deck[];
}
