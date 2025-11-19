export default function NutriScore({ item }) {
  if (!item) return null;

  // Extract needed nutrients
  const sugar = item["Data.Sugar Total"] || 0;
  const satFat = item["Data.Fat.Saturated Fat"] || 0;
  const sodium = item["Data.Major Minerals.Sodium"] || 0;
  const protein = item["Data.Protein"] || 0;
  const fiber = item["Data.Fiber"] || 0;

  // ----------------------------
  // NEGATIVE POINTS
  // ----------------------------
  const sugarPoints =
    sugar > 45 ? 10 : sugar > 30 ? 7 : sugar > 15 ? 4 : sugar > 5 ? 2 : 0;

  const satFatPoints =
    satFat > 10 ? 10 : satFat > 5 ? 7 : satFat > 3 ? 4 : satFat > 1 ? 2 : 0;

  const sodiumPoints =
    sodium > 900
      ? 10
      : sodium > 600
      ? 7
      : sodium > 300
      ? 4
      : sodium > 90
      ? 2
      : 0;

  const negative = sugarPoints + satFatPoints + sodiumPoints;

  // ----------------------------
  // POSITIVE POINTS
  // ----------------------------
  const proteinPoints =
    protein > 20 ? 5 : protein > 10 ? 3 : protein > 5 ? 2 : protein > 1 ? 1 : 0;

  const fiberPoints =
    fiber > 7 ? 5 : fiber > 3 ? 3 : fiber > 1 ? 2 : fiber > 0.5 ? 1 : 0;

  const positive = proteinPoints + fiberPoints;

  const score = negative - positive;

  // ----------------------------
  // Grade mapping
  // ----------------------------
  const grade =
    score <= -1
      ? "A"
      : score <= 2
      ? "B"
      : score <= 10
      ? "C"
      : score <= 18
      ? "D"
      : "E";

  const colors = {
    A: "#008148",
    B: "#85BB2F",
    C: "#FECB2F",
    D: "#EE8100",
    E: "#E63E11",
  };

  const emojis = {
    A: "😍",
    B: "😎",
    C: "🙂",
    D: "🤔",
    E: "💀",
  };

  const letters = ["A", "B", "C", "D", "E"];

  return (
    <div className="mt-5 sm:mt-28 flex flex-col items-center">
      <div className="flex gap-2">
        {letters.map((letter) => {
          const isActive = letter === grade;

          return (
            <div
              key={letter}
              className={`
                flex items-center justify-center
                w-12 h-16 rounded-md font-bold text-xl
                transition-all duration-200
                shadow-md
                ${isActive ? "scale-110 text-white" : "opacity-40 text-white"}
              `}
              style={{
                backgroundColor: colors[letter],
              }}
            >
              {letter}
            </div>
          );
        })}
      </div>

      {/* Optional debug info */}
      <div className="mt-4 text-gray-500 text-xl">
        NutriScore: <span className="font-bold text-orange-500">{grade}</span>{" "}
        {emojis[grade]}
      </div>
    </div>
  );
}
