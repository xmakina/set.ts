import drawFrom from "../drawFrom";
import { Deck } from "../model/Deck";
import { Board } from "../model/Board";

export default function <T>(
  deck: Deck<T>,
  rows: number,
  columns: number,
): Board<T> {
  const spaces = Array(rows)
    .fill(false)
    .map(() =>
      Array(columns)
        .fill(false)
        .map(() => {
          const result = drawFrom(deck);
          deck = { deck: result.deck, seed: result.seed };
          return result.result;
        }),
    );

  return { spaces, deck };
}
