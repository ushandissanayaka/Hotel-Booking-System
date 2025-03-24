import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaHotel, FaCalendarAlt, FaUsers, FaChartLine, FaCog, FaSignOutAlt } from 'react-icons/fa';

const AdminSidebar = ({ currentPath, onLogout }) => {
  const menuItems = [
    { name: 'Bookings', path: '/admin/bookings', icon: <FaCalendarAlt /> },
    { name: 'Hotels', path: '/admin/hotels', icon: <FaHotel /> },
  ];

  const isActive = (path) => {
    return currentPath === path || (path !== '/admin' && currentPath.startsWith(path));
  };

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link to="/admin" className="flex items-center">
          <span className="text-2xl font-bold text-white">Luxury Stay</span>
        </Link>
        <p className="text-gray-400 text-sm mt-1">Admin Dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 pt-6 pb-4 overflow-y-auto">
        <div className="px-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive(item.path)
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`mr-3 ${isActive(item.path) ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
              >
                {item.icon}
              </motion.div>
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors duration-200"
        >
          <FaSignOutAlt className="mr-3 text-gray-400" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
