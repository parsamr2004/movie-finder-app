import { Link } from "react-router";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-sm text-neutral-300">Created By <span className="font-medium text-white">parsa</span></p>
            <p className="text-xs text-neutral-400">© {year} All rights reserved</p>
          </div>

          <nav className="flex items-center justify-center gap-2">
            <Link
              to="/"
              className="px-4 py-2 rounded-full text-sm text-neutral-200 hover:text-white hover:bg-white/10 transition"
            >
              About
            </Link>
            <Link
              to="/"
              className="px-4 py-2 rounded-full text-sm text-neutral-200 hover:text-white hover:bg-white/10 transition"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

