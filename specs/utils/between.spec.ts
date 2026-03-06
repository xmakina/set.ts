import getBetween from "../../src/utils/between";

describe("with the between function", () => {
  it("returns the maximum", () => {
    expect(getBetween(() => 1)(10)).toEqual(10);
  });

  it("returns the minimum", () => {
    expect(getBetween(() => 0)(10)).toEqual(0);
  });

  it("returns a whole number", () => {
    expect(getBetween(() => 0.25)(10)).toEqual(3);
  });
});
