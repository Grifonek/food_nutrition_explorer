import { motion } from "framer-motion";
import { Info, ShoppingCart, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";

import { scaleNutrients } from "../utils/scaleNutrients";
import { useOutsideClick } from "../utils/useOutsideClick";

function Cart(props) {
  const {
    setShowInfo,
    showInfo,
    cart,
    selectedItem,
    showCartSummary,
    setShowCartSummary,
    setCart,
  } = props;

  const ref = useOutsideClick(() => setShowInfo(false));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.7 }}
      className="relative mt-10 bg-white p-6 rounded-2xl shadow max-w-3xl mx-auto"
    >
      {/* info button */}
      <button
        onClick={() => setShowInfo(!showInfo)}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 shadow cursor-pointer"
      >
        <Info />
      </button>

      <h2 className="text-2xl lg:text-3xl font-bold mb-4">My Cart</h2>

      {/* checkbox for showing cart summary */}
      {cart.length !== 0 && selectedItem && (
        <div className="absolute top-5 left-6 flex max-sm:flex-col items-center sm:gap-2 mb-4">
          <input
            type="checkbox"
            id="toggle"
            checked={showCartSummary}
            onChange={() => setShowCartSummary(!showCartSummary)}
            className="w-5 h-5 rounded border-orange-500 text-orange-500 focus:ring-orange-500"
          />
          <label
            htmlFor="toggle"
            className="text-sm lg:text-lg font-semibold select-none"
          >
            Show Info
          </label>
        </div>
      )}

      {/* info */}
      {showInfo && (
        <div
          ref={ref}
          className="absolute top-14 right-4 w-64 p-4 bg-white rounded-xl shadow-lg border text-sm z-50"
        >
          <h3 className="font-semibold mb-2">How to add items</h3>
          <table className="w-full text-left text-gray-700 text-sm">
            <tbody>
              <tr>
                <td className="pr-2 font-semibold">
                  <ShoppingCart className="size-8" />
                </td>
                <td>
                  Click the 🛒 sign on any menu item to add it to your cart.
                </td>
              </tr>
              <tr>
                <td className="pr-2 font-semibold">Amount</td>
                <td>
                  You can adjust the quantity in your cart for accurate totals.
                </td>
              </tr>
              <tr>
                <td className="pr-2 font-semibold">Cart Summary</td>
                <td>
                  Toggle the "Show Info" checkbox to view totals for all items.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {cart.length !== 0 ? (
        <div className="overflow-x-auto pb-3">
          <table className="w-full text-left border-collapse min-w-[600px] max-sm:min-w-full">
            <thead>
              <tr>
                <th className="border-b p-2 text-sm max-sm:text-xs">Item</th>
                <th className="border-b p-2 text-sm max-sm:text-xs">
                  Amount (g)
                </th>
                <th className="border-b p-2 text-sm max-sm:text-xs">
                  Calories
                </th>
                <th className="border-b p-2 text-sm max-sm:text-xs">Protein</th>
                <th className="border-b p-2 text-sm max-sm:text-xs">Carbs</th>
                <th className="border-b p-2 text-sm max-sm:text-xs">Fat</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((entry, i) => {
                const scaled = scaleNutrients(entry.item, entry.amount);

                return (
                  <tr key={i} className="hover:bg-orange-50">
                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      {entry.item.Description}
                    </td>

                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      <input
                        type="number"
                        value={entry.amount}
                        onChange={(e) => {
                          const newAmount = Number(e.target.value);
                          setCart((prev) =>
                            prev.map((x, idx) =>
                              idx === i ? { ...x, amount: newAmount } : x
                            )
                          );
                        }}
                        className="w-16 p-1 border rounded text-sm max-sm:text-xs"
                      />
                    </td>

                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      {(
                        scaled["Data.Carbohydrate"] * 4 +
                        scaled["Data.Protein"] * 4 +
                        scaled["Data.Fat.Total Lipid"] * 9
                      ).toFixed(1)}
                    </td>

                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      {scaled["Data.Protein"]?.toFixed(2)}
                    </td>

                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      {scaled["Data.Carbohydrate"]?.toFixed(2)}
                    </td>

                    <td className="border-b p-2 text-sm max-sm:text-xs">
                      {scaled["Data.Fat.Total Lipid"]?.toFixed(2)}
                    </td>

                    <td className="text-center align-middle">
                      <button
                        onClick={() =>
                          setCart((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        className="text-red-500 hover:text-red-700 cursor-pointer inline-flex items-center justify-center"
                      >
                        <X size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <button
            className="w-full flex justify-center gap-x-1 mt-4 py-2 bg-orange-500 text-white rounded-xl shadow cursor-pointer hover:bg-orange-600 font-semibold"
            onClick={() => {
              toast.success("Your cart is empty now!");
              setCart([]);
            }}
          >
            <Trash2 />
            Clear cart
          </button>
        </div>
      ) : (
        <div className="lg:text-lg italic">
          Your cart is empty... <br /> Add some items to fully enjoy this app!
        </div>
      )}
    </motion.div>
  );
}

export default Cart;
