import createSetCards from "../src/createSetCards";

describe("when creating a set deck", () => {
  it("contains 81 cards", () => {
    expect(createSetCards().length).toEqual(81);
  });
});
