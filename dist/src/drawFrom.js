import getBetween from "./utils/between";
import { mulberry32 } from "./utils/mulberry32";
export default function drawFrom({ deck, seed }) {
    const rng = mulberry32(seed);
    const nextCardIndex = getBetween(rng)(deck.length - 1);
    const updatedDeck = [
        ...deck.slice(0, nextCardIndex),
        ...deck.slice(nextCardIndex + 1),
    ];
    return { result: deck[nextCardIndex], deck: updatedDeck, seed };
}
