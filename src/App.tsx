import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import foodData from "./data/food.json";

import BasicInfo from "./components/BasicInfo";
import Cart from "./components/Cart";
import CartSummary from "./components/CartSummary";
import Footer from "./components/Footer";
import MenuBtn from "./components/MenuBtn";
import MenuModal from "./components/MenuModal";
import Welcome from "./components/Welcome";

import { GitHub, Top10 } from "./components/Links";
import { scaleNutrients } from "./utils/scaleNutrients";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [cart, setCart] = useState<any[]>([]);
  const [menuPath, setMenuPath] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [menuData, setMenuData] = useState(null);
  const [showCartSummary, setShowCartSummary] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // init
  useEffect(() => {
    // building menu structure from food.json
    // structure: { [category]: [ items ] }
    const data = foodData.reduce((acc, item) => {
      const cat = item.Category || "Other";

      // if cat not listed, add to object
      if (!acc[cat]) acc[cat] = [];

      acc[cat].push(item);

      return acc;
    }, {} as Record<string, any[]>);

    // setting created object as menu
    setMenuData(data);
  }, []);

  // determining current level of menu
  const currentLevel: Record<string, any> | any[] =
    menuPath.length === 0
      ? menuData
      : menuPath.length === 1
      ? menuData![menuPath[0]]
      : menuPath.reduce((acc, key) => {
          if (Array.isArray(acc)) return acc;
          return acc[key];
        }, menuData);

  const isCategory = currentLevel && !Array.isArray(currentLevel);

  const categoryKeys = isCategory ? Object.keys(currentLevel) : [];

  const itemsToShow =
    isCategory && search.trim().length > 0
      ? categoryKeys.filter((k) =>
          k.toLowerCase().includes(search.toLowerCase())
        )
      : categoryKeys.sort();

  // function for clicking on food item
  const handleBubbleClick = (keyOrItem: any) => {
    // if keyOrItem is actual item object
    if (Array.isArray(currentLevel)) {
      setSelectedItem(keyOrItem);
      setIsMenuOpen(false);
      setMenuPath([]);

      toast.success(
        <span>
          Added <strong>{keyOrItem.Description}</strong> to your cart!
        </span>
      );
    } else {
      // currentLevel is object of categories
      setMenuPath([...menuPath, keyOrItem]);
    }
  };

  // function for adding item to cart
  const handleAddToCart = (item: any) => {
    if (Array.isArray(currentLevel)) {
      setCart((prev) => [...prev, { item, amount: 100 }]);
      setIsMenuOpen(false);
      setMenuPath([]);

      toast.success(
        <span>
          Added <strong>{item.Description}</strong> to your cart!
        </span>
      );
    }
  };

  // function for step back in bubble menu
  const handleBack = () => {
    setMenuPath(menuPath.slice(0, -1));
  };

  // summarized cart
  const cartSummary = cart.reduce((acc, entry) => {
    const scaled = scaleNutrients(entry.item, entry.amount);

    for (const key in scaled) {
      acc[key] = (acc[key] || 0) + scaled[key];
    }
    return acc;
  }, {});

  // props
  const MenuProps = {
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
  };

  const CartProps = {
    setShowInfo,
    showInfo,
    cart,
    selectedItem,
    showCartSummary,
    setShowCartSummary,
    setCart,
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-center flex flex-col justify-between">
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-6">
          Food Nutrition Explorer
        </h1>

        {/* menu button */}
        <MenuBtn setIsMenuOpen={setIsMenuOpen} />

        {/* menu modal */}
        {isMenuOpen && <MenuModal {...MenuProps} />}

        {/* basic info for selected item or cart */}
        {selectedItem || cart.length !== 0 ? (
          <BasicInfo
            setSelectedItem={setSelectedItem}
            selectedItem={selectedItem}
            showCartSummary={showCartSummary}
            cartSummary={cartSummary}
          />
        ) : (
          <Welcome />
        )}

        {/* cart */}
        <Cart {...CartProps} />

        {/* cart summary */}
        {cart.length !== 0 && <CartSummary cartSummary={cartSummary} />}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.7 }}
      >
        {/* links */}
        <h2 className="text-3xl font-bold mt-12 mb-6">Other links</h2>
        <div className="flex flex-col gap-y-2 mb-4">
          <Top10 />
          <GitHub />
        </div>

        <Footer />
      </motion.div>
    </div>
  );
}
