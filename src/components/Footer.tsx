function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="flex max-sm:flex-col justify-center mt-auto gap-x-1 text-orange-500">
      &copy; Copyright {year},
      <a
        href="https://grifonekio.site/"
        target="_blank"
        rel="noreferrer"
        className="underline hover:text-emerald-500"
      >
        Max Demel,
      </a>
      Michaela Zvolenská, Vendula Milotová
    </div>
  );
}

export default Footer;
