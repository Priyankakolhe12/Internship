import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-slate-900 shadow-lg">

      <div className="max-w-6xl mx-auto px-6 py- flex items-center justify-between">

        <Link to="/" className="flex items-center gap-4">

          <img
            src="/logo.png"
            alt="EasyBuy Logo"
            className="w-20 h-20 object-contain"
          />

          <h1 className="text-4xl font-bold text-white tracking-wide">
            EasyBuy
          </h1>

        </Link>

        <nav className="flex gap-8 text-slate-300 text-lg font-medium">
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>
          <Link to="/products" className="hover:text-blue-400 transition">
            Products
          </Link>
          <Link to="/about" className="hover:text-blue-400 transition">
            About
          </Link>
          <Link to="/help" className="hover:text-blue-400 transition">
            Help
          </Link>
          <Link to="/setting" className="hover:text-blue-400 transition">
            Setting
          </Link>
        </nav>

      </div>

    </header>
  );
}

export default Header;
