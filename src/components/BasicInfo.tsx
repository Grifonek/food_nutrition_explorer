import { CircleX } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getMineralData,
  getPieData,
  getVitaminsData,
} from "../utils/chartData";
import { floorToTwo } from "../utils/roundTwoDecimals";
import useMediaQuery from "../utils/useMediaQuery";

import NutriScore from "./NutriScore";
import { createMineralTooltip, createVitaminTooltip } from "./Tooltips";

function BasicInfo({
  setSelectedItem,
  selectedItem,
  showCartSummary,
  cartSummary,
}) {
  // pie data
  const pieData = getPieData(selectedItem, cartSummary);

  // minerals
  const barDataMinerals = getMineralData(selectedItem, cartSummary);

  // vitamins
  const barDataVitamins = getVitaminsData(selectedItem, cartSummary);

  // tooltips for barcharts
  const MineralTooltip = createMineralTooltip(
    selectedItem,
    showCartSummary,
    floorToTwo
  );
  const VitaminTooltip = createVitaminTooltip(
    selectedItem,
    showCartSummary,
    floorToTwo
  );

  const isSmall = useMediaQuery("(max-width: 640px)");
  const isLarge = useMediaQuery("(max-width: 1024px)");

  return (
    <div className="relative mt-10 bg-white p-6 rounded-2xl shadow max-w-7xl mx-auto">
      {selectedItem && (
        <button
          onClick={() => setSelectedItem(null)}
          className="absolute top-3 right-3 bg-orange-500 hover:bg-orange-600 w-8 h-8 flex items-center justify-center rounded-full text-xl font-semibold shadow-sm cursor-pointer"
        >
          <CircleX />
        </button>
      )}

      <h1 className="text-2xl lg:text-3xl font-bold">Nutrition Overview</h1>
      <h2 className="text-xl lg:text-2xl italic mb-4">
        {selectedItem && !showCartSummary
          ? selectedItem.Description
          : "Your cart"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="max-sm:h-64 h-full flex flex-col">
          <h2 className="bg-orange-500 p-0.5 rounded-2xl text-white text-xl lg:text-2xl">
            Macronutrients
          </h2>

          {/* piechart */}
          <div className="size-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  dataKey={!selectedItem || showCartSummary ? "cart" : "value"}
                  data={pieData}
                  label={({ value }) => `${floorToTwo(value)} g`}
                  outerRadius={isSmall ? 65 : isLarge ? 120 : 160}
                >
                  {pieData.map((item, index) => (
                    <Cell key={index} fill={item.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* legend */}
          <div className="flex justify-center gap-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="max-sm:w-3 max-sm:h-3 w-4 h-4 rounded-sm"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm max-sm:text-xs font-medium">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h2 className="bg-orange-500 p-0.5 rounded-2xl text-white text-xl lg:text-2xl">
            Micronutrients
          </h2>

          <div className="flex flex-col max-sm:mt-3">
            {/* minerals */}
            <div className="h-56">
              <ResponsiveContainer>
                <BarChart data={barDataMinerals}>
                  <XAxis dataKey="name" />
                  <YAxis
                    label={{
                      value: "mg",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip content={<MineralTooltip />} />
                  <Bar
                    dataKey={
                      !selectedItem || showCartSummary ? "cart" : "value"
                    }
                    fill="#fdba74"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* vitamins */}
            <div className="h-56">
              <ResponsiveContainer>
                <BarChart data={barDataVitamins}>
                  <XAxis dataKey="name" />
                  <YAxis
                    label={{
                      value: "mg",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip content={<VitaminTooltip />} />
                  <Bar
                    dataKey={
                      !selectedItem || showCartSummary ? "cart" : "value"
                    }
                    fill="#c2410c"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <NutriScore
        item={!selectedItem || showCartSummary ? cartSummary : selectedItem}
      />
    </div>
  );
}

export default BasicInfo;
