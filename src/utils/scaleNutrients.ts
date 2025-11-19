// function for scaling nutrients
export const scaleNutrients = (item: any, amount: number) => {
  const factor = amount / 100;

  const scaled = {};

  for (const key in item) {
    // if numerical value, scale
    if (key.startsWith("Data.") && typeof item[key] === "number") {
      scaled[key] = item[key] * factor;
    }
  }

  return scaled;
};
