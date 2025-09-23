"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
const typeorm_1 = require("typeorm");
const deck_entity_1 = require("../../decks/entities/deck.entity");
let Card = class Card {
    id;
    front;
    back;
    deckId;
    deck;
    dueDate;
    interval;
    easeFactor;
    repetitions;
};
exports.Card = Card;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Card.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Card.prototype, "front", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Card.prototype, "back", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'deck_id' }),
    __metadata("design:type", String)
], Card.prototype, "deckId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => deck_entity_1.Deck, (deck) => deck.cards),
    (0, typeorm_1.JoinColumn)({ name: 'deck_id' }),
    __metadata("design:type", deck_entity_1.Deck)
], Card.prototype, "deck", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'due_date', type: 'timestamp with time zone' }),
    __metadata("design:type", Date)
], Card.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Card.prototype, "interval", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float', default: 2.5 }),
    __metadata("design:type", Number)
], Card.prototype, "easeFactor", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Card.prototype, "repetitions", void 0);
exports.Card = Card = __decorate([
    (0, typeorm_1.Entity)('cards'),
    (0, typeorm_1.Index)(['deckId', 'dueDate'])
], Card);
//# sourceMappingURL=card.entity.js.map