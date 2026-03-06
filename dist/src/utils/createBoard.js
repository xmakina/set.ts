import drawFrom from "../drawFrom";
export default function (deck, rows, columns) {
    const spaces = Array(rows)
        .fill(false)
        .map(() => Array(columns)
        .fill(false)
        .map(() => {
        const result = drawFrom(deck);
        deck = { deck: result.deck, seed: result.seed };
        return result.result;
    }));
    return { spaces, deck };
}
