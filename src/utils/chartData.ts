export const getMineralData = (selectedItem: any, cartSummary: any) => {
  return [
    {
      name: "Ca",
      nameLong: "Calcium",
      value: selectedItem?.["Data.Major Minerals.Calcium"] || 0,
      cartSum: cartSummary?.["Data.Major Minerals.Calcium"] || 0,
    },
    {
      name: "Fe",
      nameLong: "Iron",
      value: selectedItem?.["Data.Major Minerals.Iron"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Iron"] || 0,
    },
    {
      name: "Cu",
      nameLong: "Copper",
      value: selectedItem?.["Data.Major Minerals.Copper"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Copper"] || 0,
    },
    {
      name: "Mg",
      nameLong: "Magnesium",
      value: selectedItem?.["Data.Major Minerals.Magnesium"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Magnesium"] || 0,
    },
    {
      name: "P",
      nameLong: "Phosphorus",
      value: selectedItem?.["Data.Major Minerals.Phosphorus"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Phosphorus"] || 0,
    },
    {
      name: "K",
      nameLong: "Potassium",
      value: selectedItem?.["Data.Major Minerals.Potassium"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Potassium"] || 0,
    },
    {
      name: "Na",
      nameLong: "Sodium",
      value: selectedItem?.["Data.Major Minerals.Sodium"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Sodium"] || 0,
    },
    {
      name: "Zn",
      nameLong: "Zinc",
      value: selectedItem?.["Data.Major Minerals.Zinc"] || 0,
      cart: cartSummary?.["Data.Major Minerals.Zinc"] || 0,
    },
  ];
};

export const getVitaminsData = (selectedItem: any, cartSummary: any) => {
  return [
    {
      name: "A",
      nameLong: "Vitamin A",
      value: selectedItem?.["Data.Vitamins.Vitamin A - RAE"] / 1000 || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin A - RAE"] / 1000 || 0,
    },
    {
      name: "B12",
      nameLong: "Vitamin B12",
      value: selectedItem?.["Data.Vitamins.Vitamin B12"] / 1000 || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin B12"] / 1000 || 0,
    },
    {
      name: "B6",
      nameLong: "Vitamin B6",
      value: selectedItem?.["Data.Vitamins.Vitamin B6"] || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin B6"] || 0,
    },
    {
      name: "C",
      nameLong: "Vitamin C",
      value: selectedItem?.["Data.Vitamins.Vitamin C"] || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin C"] || 0,
    },
    {
      name: "E",
      nameLong: "Vitamin E",
      value: selectedItem?.["Data.Vitamins.Vitamin E"] || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin E"] || 0,
    },
    {
      name: "K",
      nameLong: "Vitamin K",
      value: selectedItem?.["Data.Vitamins.Vitamin K"] / 1000 || 0,
      cart: cartSummary?.["Data.Vitamins.Vitamin K"] / 1000 || 0,
    },
  ];
};

export const getPieData = (selectedItem: any, cartSummary: any) => {
  return [
    {
      name: "Protein",
      value: selectedItem?.["Data.Protein"] || 0,
      cart: cartSummary?.["Data.Protein"] || 0,
      color: "#f87171",
    },
    {
      name: "Carbs",
      value: selectedItem?.["Data.Carbohydrate"] || 0,
      cart: cartSummary?.["Data.Carbohydrate"] || 0,
      color: "#a3e635",
    },
    {
      name: "Fat",
      value: selectedItem?.["Data.Fat.Total Lipid"] || 0,
      cart: cartSummary?.["Data.Fat.Total Lipid"] || 0,
      color: "#facc15",
    },
  ];
};
