import { Board } from "../../src/model/Board";
import createBoard from "../../src/utils/createBoard";

describe("when creating a board", () => {
  const columns = 2,
    rows = 3;
  const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let subject: Board<number>;
  beforeEach(() => {
    subject = createBoard({ deck: cards, seed: 1 }, rows, columns);
  });

  it("creates the right sized board", () => {
    expect(subject.spaces.length).toEqual(3);
    expect(subject.spaces[0].length).toEqual(2);
  });

  it("returns an emptier deck of cards", () => {
    expect(subject.deck.deck.length).toEqual(3);
  });

  it("populates the board", () => {
    expect(subject.spaces[0][0]).toEqual(6);
    expect(subject.spaces[1][1]).toEqual(4);
    expect(subject.spaces[2][1]).toEqual(3);
  });
});
