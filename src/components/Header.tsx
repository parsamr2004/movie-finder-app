import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Search } from "lucide-react";
import { navigation } from "../const/navigation";
import userIcon from "../assets/user.png"
import filmIcon from "../assets/film.png"

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentQ = useMemo(() => {
    const params = new URLSearchParams(location.search || "");
    return params.get("q") || "";
  }, [location.search]);

  const [searchInput, setSearchInput] = useState(currentQ);

  useEffect(() => {
    setSearchInput(currentQ);
  }, [currentQ]);

  useEffect(() => {
    if (searchInput?.trim()) {
      const q = searchInput.trim();
      if (q !== currentQ) navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  }, [searchInput, currentQ, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-black/40 backdrop-blur">
      <div className="container mx-auto h-full px-4 flex items-center">
        <Link to="/" className="shrink-0">
          <img src={filmIcon} alt="Logo" width={40} height={32} className="block" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {navigation.map((nav, index) => (
            <NavLink
              key={`${nav.label}-header-${index}`}
              to={nav.href}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm transition hover:text-neutral-100 hover:bg-white/5 ${
                  isActive ? "text-neutral-100 bg-white/10" : "text-neutral-300"
                }`
              }
            >
              {nav.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <form onSubmit={handleSubmit} className="hidden lg:flex items-center">
            <div className="flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/10 hover:ring-white/20 focus-within:ring-white/30 px-3 py-1.5 transition">
              <Search className="w-5 h-5 text-white/80" aria-hidden />
              <input
                type="text"
                inputMode="search"
                autoComplete="off"
                placeholder="Search here..."
                className="bg-transparent placeholder-white/60 text-white outline-none border-0 w-56"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search"
              />
              <button type="submit" className="sr-only">
                Search
              </button>
            </div>
          </form>

          <Link
            to="/"
            className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/10 hover:ring-white/30 active:scale-95 transition"
            aria-label="Account"
            title="Account"
          >
            <img
              src={userIcon}
              alt="User"
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

