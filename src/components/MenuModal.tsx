import { CircleArrowLeft, CircleX, ShoppingCart } from "lucide-react";
import { useOutsideClick } from "../utils/useOutsideClick";
import toast from "react-hot-toast";

function MenuModal(props) {
  const {
    menuPath,
    handleBack,
    setIsMenuOpen,
    setMenuPath,
    isCategory,
    search,
    setSearch,
    currentLevel,
    setSelectedItem,
    handleAddToCart,
    itemsToShow,
    handleBubbleClick,
    setShowCartSummary,
  } = props;

  const ref = useOutsideClick(() => {
    setIsMenuOpen(false);
    setMenuPath([]);
  });

  return (
    <div className="fixed inset-0 bg-black/40 z-9999 flex items-center justify-center p-4">
      <div
        ref={ref}
        className="bg-white rounded-2xl shadow-xl w-full max-w-3xl h-[80vh] relative flex flex-col z-10000"
      >
        {/* header */}
        <div className="p-4 border-b flex items-center justify-between">
          {menuPath.length > 0 ? (
            <button
              onClick={handleBack}
              className="bg-orange-500 hover:bg-orange-600 w-8 h-8 flex items-center justify-center rounded-full text-xl font-semibold shadow-sm cursor-pointer"
            >
              <CircleArrowLeft />
            </button>
          ) : (
            <div />
          )}

          <h2 className="text-xl font-semibold">Select item</h2>

          {/* close button */}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              setMenuPath([]);
            }}
            className="bg-orange-500 hover:bg-orange-600 w-8 h-8 flex items-center justify-center rounded-full text-xl font-semibold shadow-sm cursor-pointer"
          >
            <CircleX />
          </button>
        </div>

        {/* search bar */}
        {isCategory && (
          <div className="px-4 py-2 border-b">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full p-2 border-2 rounded-lg border-orange-500 focus:border-orange-300 focus:outline-hidden"
              autoFocus
            />
          </div>
        )}

        {/* menu content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {Array.isArray(currentLevel) ? (
              currentLevel.map((item) => (
                <button
                  key={item.Description}
                  onClick={() => {
                    setSelectedItem(item);
                    setIsMenuOpen(false);
                    setMenuPath([]);
                    setShowCartSummary(false);

                    toast.success(
                      <span>
                        Added <strong>{item.Description}</strong> to your view!
                      </span>
                    );
                  }}
                  className="px-4 py-2 bg-orange-200 hover:bg-orange-300 rounded-full flex items-center gap-x-2"
                >
                  {item.Description}{" "}
                  <span
                    className="bg-orange-500 hover:bg-orange-600 w-8 h-8 flex items-center justify-center rounded-full text-xl font-semibold shadow-sm cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                  >
                    <ShoppingCart />
                  </span>
                </button>
              ))
            ) : itemsToShow.length !== 0 ? (
              itemsToShow.map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    setSearch("");
                    handleBubbleClick(key);
                  }}
                  className={`px-4 py-2 hover:bg-orange-300 rounded-full ${
                    key.toLowerCase() === search.trim().toLowerCase()
                      ? "bg-orange-400 font-bold hover:bg-orange-500"
                      : "bg-orange-200"
                  }`}
                >
                  {key}
                </button>
              ))
            ) : (
              <div className="text-gray-500 text-lg mt-4">
                No items found for this search
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuModal;
