const getBetween =
  (rand: () => number) =>
  (max: number, min: number = 0) =>
    Math.round(rand() * (max - min) + min);

export default getBetween;
