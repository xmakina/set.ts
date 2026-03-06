import type {
  SetCard,
  Shape,
  Color,
  NumberValue,
  Shading,
} from "./model/SetCard";

export default function (): SetCard[] {
  const shapes: Shape[] = ["circle", "rectangle", "diamond"];
  const colors: Color[] = ["red", "green", "purple"];
  const numbers: NumberValue[] = [1, 2, 3];
  const shadings: Shading[] = ["solid", "striped", "open"];

  const deck: SetCard[] = [];

  for (const shape of shapes) {
    for (const color of colors) {
      for (const number of numbers) {
        for (const shading of shadings) {
          deck.push({ shape, color, number, shading });
        }
      }
    }
  }

  return deck;
}
