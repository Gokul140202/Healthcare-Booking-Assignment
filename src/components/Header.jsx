import { Link } from "react-router-dom";

const Header = () => (
  <header className="bg-white shadow sticky top-0 z-10">
    <div className="max-w-6xl mx-auto flex items-center justify-start px-6 py-4">
      <Link to="/" className="text-[45px] font-bold text-indigo-600">
        HealthBook
      </Link>
      <nav className="ml-auto space-x-6">
        <Link
          to="/"
          className="text-gray-600 hover:text-green-600 transition text-3xl"
        >
          Doctors
        </Link>
      </nav>
    </div>
  </header>
);

export default Header;
