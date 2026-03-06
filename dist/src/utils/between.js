const getBetween = (rand) => (max, min = 0) => Math.round(rand() * (max - min) + min);
export default getBetween;
