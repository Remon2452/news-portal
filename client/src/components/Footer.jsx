
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">BanglaNews</h2>
          <p className="text-sm text-gray-400">
            সর্বশেষ ও নির্ভরযোগ্য সংবাদ সবার আগে জানতে আমাদের সাথেই থাকুন।
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/news" className="hover:text-white">All News</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm text-gray-400">Email: info@banglanews.com</p>
          <p className="text-sm text-gray-400">Dhaka, Bangladesh</p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 border-t border-gray-800 mt-8 pt-4">
        © <div className="text-center text-xs text-gray-500 border-t border-gray-800 mt-8 pt-4">
  © {new Date().getFullYear()} BanglaNews. All rights reserved. | Developed by <span className="text-red-500 font-semibold">Shahadat Hossain Remon</span>
</div>
      </div>
    </footer>
  );
};

export default Footer;
