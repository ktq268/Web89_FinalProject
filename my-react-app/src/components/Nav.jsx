import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center h-16">
        <Link to="/">
          <img src="src/assets/logo.jpg" alt="Edupress Logo" className="h-6" />
        </Link>
        <div className="space-x-6">
          <Link to="/" className="text-base font-medium text-gray-700 hover:text-gray-900">Home</Link>
          <Link to="/courses" className="text-base font-medium text-gray-700 hover:text-gray-900">Courses</Link>
          <Link to="/pages" className="text-base font-medium text-gray-700 hover:text-gray-900">Pages</Link>
          <Link to="/learnpress-add-ons" className="text-base font-medium text-gray-700 hover:text-gray-900">LearnPress Add-Ons</Link>
          <Link to="/premium-themes" className="text-base font-medium text-gray-700 hover:text-gray-900">Premium Themes</Link>
          <Link to="/backend-demo" className="text-base font-medium text-gray-700 hover:text-gray-900">Backend Demo</Link>
        </div>
        <div className="flex items-center space-x-4">
          
          <Link to="/profile" className="bg-white text-black border border-black rounded-full px-4 py-2 hover:bg-gray-100 text-sm font-medium">Login/Register</Link>
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-black border border-black rounded-full px-2 py-2 hover:text-gray-900" />

        </div>
      </div>
    </nav>
  );
}