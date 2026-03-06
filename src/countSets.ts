import isSet from "./isSet";
import { Card } from "./model/SetCard";

export default function (cards: Card[]): number {
  let count = 0;

  for (let i = 0; i < cards.length - 2; i++)
    for (let j = i + 1; j < cards.length - 1; j++)
      for (let k = j + 1; k < cards.length; k++)
        if (isSet(cards[i], cards[j], cards[k])) count++;

  return count;
}
