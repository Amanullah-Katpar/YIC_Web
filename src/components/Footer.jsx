function Footer() {
  return (
    <footer className="border-t border-green-200 bg-white border-2 border-red-700">
      <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-emerald-700 md:px-8">
        Copyright {new Date().getFullYear()} Youth Innovation Challenge (YIC). All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
