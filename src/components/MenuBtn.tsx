function MenuBtn({ setIsMenuOpen }) {
  return (
    <button
      onClick={() => setIsMenuOpen(true)}
      className="text-xl lg:text-2xl px-6 py-3 bg-orange-500 text-white rounded-xl shadow cursor-pointer hover:bg-orange-600"
    >
      Open Menu
    </button>
  );
}

export default MenuBtn;
