import { Flame, Github } from "lucide-react";
import { Link } from "react-router-dom";

export function Top10() {
  return (
    <Link
      to="/top10"
      className="flex gap-x-1 px-6 py-3 bg-orange-500 text-white rounded-xl shadow cursor-pointer hover:bg-orange-600 font-semibold text-lg items-center justify-center"
    >
      <Flame /> TOP 10
    </Link>
  );
}

export function GitHub() {
  return (
    <a
      href="https://github.com/Grifonek/food_nutrition_explorer"
      target="_blank"
      className="flex gap-x-1 px-6 py-3 bg-orange-500 text-white rounded-xl shadow cursor-pointer hover:bg-orange-600 font-semibold text-lg items-center justify-center"
    >
      <Github /> Code
    </a>
  );
}

export default { Top10, GitHub };
