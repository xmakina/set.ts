import { Card } from "./model/SetCard";

export default function (a: Card, b: Card, c: Card): boolean {
  for (let i = 0; i < 4; i++) {
    if ((a[i] + b[i] + c[i]) % 3 !== 0) {
      return false;
    }
  }

  return true;
}
