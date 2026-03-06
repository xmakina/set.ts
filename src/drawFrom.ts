import getBetween from "./utils/between";
import { Deck } from "./model/Deck";
import { DrawResult } from "./model/DrawResult";
import { mulberry32 } from "./utils/mulberry32";

export default function drawFrom<T>({ deck, seed }: Deck<T>): DrawResult<T> {
  const rng = mulberry32(seed);

  const nextCardIndex = getBetween(rng)(deck.length - 1);
  const updatedDeck = [
    ...deck.slice(0, nextCardIndex),
    ...deck.slice(nextCardIndex + 1),
  ];

  return { result: deck[nextCardIndex], deck: updatedDeck, seed };
}
