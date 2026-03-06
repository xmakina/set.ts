export const SHAPES = ["circle", "rectangle", "diamond"] as const;
export const COLORS = ["red", "green", "purple"] as const;
export const NUMBERS = [1, 2, 3] as const;
export const SHADINGS = ["solid", "striped", "open"] as const;

export type Shape = "circle" | "rectangle" | "diamond";
export type Color = "red" | "green" | "purple";
export type NumberValue = 1 | 2 | 3;
export type Shading = "solid" | "striped" | "open";

export function encode(card: SetCard): Card {
  return [
    SHAPES.indexOf(card.shape),
    COLORS.indexOf(card.color),
    NUMBERS.indexOf(card.number),
    SHADINGS.indexOf(card.shading),
  ] as Card;
}

export function decode(card: Card): SetCard {
  return {
    shape: SHAPES[card[0]],
    color: COLORS[card[1]],
    number: NUMBERS[card[2]],
    shading: SHADINGS[card[3]],
  };
}

export type SetCard = {
  shape: Shape;
  color: Color;
  number: NumberValue;
  shading: Shading;
};

export type Card = [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2];
