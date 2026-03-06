import { Deck } from "./Deck";

export type Board<T> = {
  spaces: T[][];
  deck: Deck<T>;
};
