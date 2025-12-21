import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import foodData from "../data/food.json";
import ScrollToTop from "../utils/ScrollToTop";

type OptionKey = "A" | "B" | "C" | "D";

const NUTRIENT_MAP: Record<OptionKey, Array<string>> = {
  A: ["Data.Vitamins.Vitamin C", "Vitamin C"],
  B: ["Data.Major Minerals.Iron", "Iron"],
  C: ["Data.Major Minerals.Calcium", "Calcium"],
  D: ["Data.Major Minerals.Zinc", "Zinc"],
};

export default function Top10Page() {
  const [selectedOption, setSelectedOption] = useState<OptionKey>("A");
  console.log(foodData);

  const top10 = useMemo(() => {
    const nutrient = NUTRIENT_MAP[selectedOption][0];

    const withNutrients = foodData
      .map((item) => ({
        name: item.Description || "Unknown",
        amount: Math.floor(item[nutrient]) ?? 0,
      }))
      .filter((i) => i.amount > 0);

    const sorted = withNutrients.sort((a, b) => b.amount - a.amount);

    return sorted.slice(0, 10);
  }, [selectedOption]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 px-6 py-10"
    >
      <ScrollToTop />
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow max-sm:p-3 p-8 relative">
        <Link
          to="/"
          className="absolute top-4 left-4 flex items-center 
                px-2 md:px-4 py-2 bg-orange-500 text-white rounded-xl
                hover:bg-orange-600 transition font-semibold text-lg shadow"
        >
          <ArrowLeft size={20} />
        </Link>

        <h1 className="text-3xl lg:text-4xl font-bold mb-3 text-center">
          Top 10 Foods
        </h1>

        <h2 className="text-xl lg:text-2xl italic mb-3 text-center">
          Get top foods in selected category!
        </h2>

        <div className="mb-8">
          <label className="block text-left font-semibold mb-2 text-lg">
            Select nutrient:
          </label>

          <select
            value={selectedOption}
            onChange={(e) => {
              console.log(e.target.value);
              setSelectedOption(e.target.value as OptionKey);
            }}
            className="w-full p-3 rounded-lg border-2 border-orange-500 text-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            <option value="A">{NUTRIENT_MAP["A"][1]}</option>
            <option value="B">{NUTRIENT_MAP["B"][1]}</option>
            <option value="C">{NUTRIENT_MAP["C"][1]}</option>
            <option value="D">{NUTRIENT_MAP["D"][1]}</option>
          </select>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-orange-500">
              <th className="py-3 text-lg font-semibold w-10">#</th>
              <th className="py-3 text-lg font-semibold">Food</th>

              <th className="py-3 text-lg font-semibold w-48 text-center">
                {NUTRIENT_MAP[selectedOption][1]} [mg] / 100g
              </th>
            </tr>
          </thead>

          <tbody>
            {top10.map((row, i) => (
              <tr
                key={row.name}
                className="border-b border-orange-200 hover:bg-orange-50 transition"
              >
                <td className="py-3 font-bold">{i + 1}</td>
                <td className="py-3">{row.name}</td>

                <td className="py-3 font-semibold text-center w-48">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
