import countSets from "./countSets";
import createSetCards from "./createSetCards";
import { encode } from "./model/SetCard";
import mulberry32 from "./utils/mulberry32";
import shuffle from "./utils/shuffle";
export default function (size, targetSets, seed = 1) {
    const deck = createSetCards().map(encode);
    const rng = mulberry32(seed);
    while (true) {
        const shuffled = shuffle(deck, rng);
        const board = shuffled.slice(0, size);
        if (countSets(board) === targetSets) {
            return board;
        }
    }
}
