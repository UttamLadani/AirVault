
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Wind, UserRound } from "lucide-react";

const Header = ({ navigation = [] }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive
        ? "text-blue-700"
        : "text-slate-700 hover:text-blue-700"
    }`;

  return (
    <header className="sticky top-0 z-50 shadow-sm">

      {/* Company Information Bar */}
      <div className="bg-slate-900 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-center md:justify-between">
          <span>Advanced Air Parts Pty Ltd</span>

          <span className="hidden md:block">
            Guildford, NSW 2161, Australia
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-3">

          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="bg-blue-700 text-white p-2 rounded-lg">
              <Wind size={26} />
            </div>

            <span className="text-xl md:text-2xl font-bold text-slate-900">
              Air<span className="text-blue-700">Vault</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                className={linkStyle}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Trade Login and Mobile Menu */}
          <div className="flex items-center gap-2">

            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-3 md:px-5 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              <UserRound size={18} />
              <span className="hidden sm:inline">Trade Login</span>
              <span className="sm:hidden">Login</span>
            </Link>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((previous) => !previous)}
              className="lg:hidden text-slate-800 p-2"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`lg:hidden border-t border-slate-200 px-4 py-4 ${
            isMenuOpen ? "flex flex-col gap-4" : "hidden"
          }`}
        >
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={linkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  );
};

export default Header;
