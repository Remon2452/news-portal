import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('লগআউট সফল হয়েছে');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* লোগো */}
        <Link to="/" className="text-2xl font-bold text-red-600 tracking-tight">
          BanglaNews
        </Link>

        {/* মেনু লিংক */}
        <div className="flex items-center gap-5 font-medium text-gray-700">
          <Link to="/" className="hover:text-red-600">Home</Link>
          <Link to="/news" className="hover:text-red-600">News</Link>
          <Link to="/contact" className="hover:text-red-600">Contact Us</Link>

          {user ? (
            <>
              <Link to="/create-news" className="bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700">
                Create News
              </Link>
              <Link to="/dashboard" className="hover:text-red-600">
                Dashboard ({user.name})
              </Link>
              <button
                onClick={handleLogout}
                className="border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-red-600">Login</Link>
              <Link to="/register" className="bg-red-600 text-white px-4 py-1.5 rounded hover:bg-red-700">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
