function CartSummary({ cartSummary }) {
  return (
    <div className="mt-6 bg-white p-6 rounded-2xl shadow max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-3">Cart Summary</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="max-sm:flex max-sm:flex-col">
          <strong>Total Protein:</strong>{" "}
          {cartSummary["Data.Protein"]?.toFixed(2)} g
        </div>
        <div className="max-sm:flex max-sm:flex-col">
          <strong>Total Carbs:</strong>{" "}
          {cartSummary["Data.Carbohydrate"]?.toFixed(2)} g
        </div>
        <div className="max-sm:flex max-sm:flex-col">
          <strong>Total Fat:</strong>{" "}
          {cartSummary["Data.Fat.Total Lipid"]?.toFixed(2)} g
        </div>

        <div className="max-sm:flex max-sm:flex-col">
          <strong>Total Calories:</strong>{" "}
          {(
            (cartSummary["Data.Carbohydrate"] || 0) * 4 +
            (cartSummary["Data.Protein"] || 0) * 4 +
            (cartSummary["Data.Fat.Total Lipid"] || 0) * 9
          ).toFixed(1)}{" "}
          kcal
        </div>
      </div>
    </div>
  );
}

export default CartSummary;
