export declare const SHAPES: readonly ["circle", "rectangle", "diamond"];
export declare const COLORS: readonly ["red", "green", "purple"];
export declare const NUMBERS: readonly [1, 2, 3];
export declare const SHADINGS: readonly ["solid", "striped", "open"];
export type Shape = "circle" | "rectangle" | "diamond";
export type Color = "red" | "green" | "purple";
export type NumberValue = 1 | 2 | 3;
export type Shading = "solid" | "striped" | "open";
export declare function encode(card: SetCard): Card;
export declare function decode(card: Card): SetCard;
export type SetCard = {
    shape: Shape;
    color: Color;
    number: NumberValue;
    shading: Shading;
};
export type Card = [0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2];
//# sourceMappingURL=SetCard.d.ts.map