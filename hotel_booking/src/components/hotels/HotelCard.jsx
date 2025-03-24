import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaWifi, FaCoffee, FaSwimmingPool, FaParking, FaUtensils } from 'react-icons/fa';

const HotelCard = ({ hotel, onBookNow }) => {
  const { id, name, location, price, rating, description, image, amenities } = hotel;

  // Mapping of amenity names to their icons
  const amenityIcons = {
    wifi: <FaWifi />,
    breakfast: <FaCoffee />,
    pool: <FaSwimmingPool />,
    parking: <FaParking />,
    restaurant: <FaUtensils />,
  };

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    hover: { 
      y: -5,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="bg-white rounded-xl overflow-hidden shadow-md"
    >
      {/* Hotel Image */}
      <div className="relative h-52 overflow-hidden">
        <img 
          src={image || `https://source.unsplash.com/featured/?hotel,${id}`} 
          alt={name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 m-4">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-primary-700">
            <FaStar className="text-yellow-400 mr-1" /> {rating}
          </span>
        </div>
      </div>

      {/* Hotel Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 truncate">{name}</h3>
          <p className="text-xl font-bold text-primary-600">LKR {price}<span className="text-sm text-gray-500 font-normal">/day</span></p>
        </div>

        <div className="flex items-center text-gray-500 text-sm mb-4">
          <FaMapMarkerAlt className="mr-1" />
          <span>{location}</span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{description || 'Experience luxury and comfort in this stunning hotel with exceptional amenities and service.'}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {amenities && amenities.map((amenity, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
            >
              {amenityIcons[amenity] && <span className="mr-1">{amenityIcons[amenity]}</span>}
              {amenity}
            </span>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onBookNow(hotel)}
          className="w-full btn-primary"
        >
          Book Now
        </motion.button>
      </div>
    </motion.div>
  );
};

export default HotelCard;
