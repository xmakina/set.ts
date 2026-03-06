export const SHAPES = ["circle", "rectangle", "diamond"];
export const COLORS = ["red", "green", "purple"];
export const NUMBERS = [1, 2, 3];
export const SHADINGS = ["solid", "striped", "open"];
export function encode(card) {
    return [
        SHAPES.indexOf(card.shape),
        COLORS.indexOf(card.color),
        NUMBERS.indexOf(card.number),
        SHADINGS.indexOf(card.shading),
    ];
}
export function decode(card) {
    return {
        shape: SHAPES[card[0]],
        color: COLORS[card[1]],
        number: NUMBERS[card[2]],
        shading: SHADINGS[card[3]],
    };
}
