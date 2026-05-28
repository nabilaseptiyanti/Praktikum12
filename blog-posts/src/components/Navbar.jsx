import { useAuth } from '../context/AuthContext';

const Navbar = () => {

  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 shadow-sm">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">

          <div className="w-5 h-5 bg-blue-600 rounded-sm"></div>

          <h1 className="text-xl font-bold text-gray-800">
            Blog Posts
          </h1>

        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">

          <a href="#" className="text-blue-600 font-medium">
            Home
          </a>

          <a href="#">
            About
          </a>

          <a href="#">
            Contact
          </a>

        </div>

        {/* User */}
        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 text-sm">

            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              👤
            </div>

            <span className="font-medium">
              {user?.name || 'Admin'}
            </span>

          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;