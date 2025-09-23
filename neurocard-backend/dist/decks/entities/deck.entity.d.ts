import { User } from '../../users/entities/user.entity';
import { Card } from '../../cards/entities/card.entity';
export declare class Deck {
    id: string;
    name: string;
    description: string | null;
    ownerId: string;
    owner: User;
    createdAt: Date;
    cards: Card[];
}
