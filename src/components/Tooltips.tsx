export const createMineralTooltip = (
  selectedItem: any,
  showCartSummary: boolean,
  floorToTwo: (n: number) => number
) => {
  return function MineralTooltip({ active, payload }: any) {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;

    return (
      <div className="bg-white p-2 rounded-lg shadow border border-orange-500 text-sm">
        <div className="font-semibold">{data.nameLong}</div>
        <div>
          {!selectedItem || showCartSummary
            ? floorToTwo(data.cart)
            : floorToTwo(data.value)}{" "}
          mg
        </div>
      </div>
    );
  };
};

export const createVitaminTooltip = (
  selectedItem: any,
  showCartSummary: boolean,
  floorToTwo: (n: number) => number
) => {
  return function VitaminTooltip({ active, payload }: any) {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;

    return (
      <div className="bg-white p-2 rounded-lg shadow border border-orange-500 text-sm">
        <div className="font-semibold">{data.nameLong}</div>
        <div>
          {!selectedItem || showCartSummary
            ? floorToTwo(data.cart)
            : floorToTwo(data.value)}{" "}
          mg
        </div>
      </div>
    );
  };
};
