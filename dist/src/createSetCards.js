export default function () {
    const shapes = ["circle", "rectangle", "diamond"];
    const colors = ["red", "green", "purple"];
    const numbers = [1, 2, 3];
    const shadings = ["solid", "striped", "open"];
    const deck = [];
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
