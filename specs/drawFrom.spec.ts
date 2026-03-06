import { DrawResult } from "../src/model/DrawResult";
import drawFrom from "../src/drawFrom";
import { Deck } from "../src/model/Deck";

describe("with draw from", () => {
  describe("with a deck of cards", () => {
    const cards = [1, 2, 3, 4, 5];
    const deck: Deck<number> = { deck: cards, seed: 1 };

    describe("when drawing a card", () => {
      let result: DrawResult<number>;
      beforeEach(() => (result = drawFrom(deck)));

      it("draws a card", () => {
        expect(result.result).toEqual(4);
      });

      it("removes the card", () => {
        expect(result.deck.length).toEqual(4);
        expect(result.deck.indexOf(4)).toEqual(-1);
      });

      it("preserves the seed", () => {
        expect(result.seed).toEqual(1);
      });
    });
  });
});
