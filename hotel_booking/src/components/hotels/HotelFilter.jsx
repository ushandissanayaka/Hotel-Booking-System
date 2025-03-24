import React, { useState, useEffect } from 'react';
import { FaStar, FaWifi, FaCoffee, FaSwimmingPool, FaParking, FaUtensils } from 'react-icons/fa';

const HotelFilter = ({ filters, onFilterChange }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handlePriceChange = (e, index) => {
    const newPrice = [...localFilters.price];
    newPrice[index] = parseInt(e.target.value);
    
    const updatedFilters = { ...localFilters, price: newPrice };
    setLocalFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleRatingChange = (rating) => {
    const updatedFilters = { ...localFilters, rating };
    setLocalFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleAmenityChange = (amenity) => {
    let newAmenities;
    
    if (localFilters.amenities.includes(amenity)) {
      newAmenities = localFilters.amenities.filter(a => a !== amenity);
    } else {
      newAmenities = [...localFilters.amenities, amenity];
    }
    
    const updatedFilters = { ...localFilters, amenities: newAmenities };
    setLocalFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const amenities = [
    { name: 'wifi', label: 'WiFi', icon: <FaWifi /> },
    { name: 'breakfast', label: 'Breakfast', icon: <FaCoffee /> },
    { name: 'pool', label: 'Swimming Pool', icon: <FaSwimmingPool /> },
    { name: 'parking', label: 'Free Parking', icon: <FaParking /> },
    { name: 'restaurant', label: 'Restaurant', icon: <FaUtensils /> },
  ];

  return (
    <div className="space-y-6">
      {/* Price Range Filter */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Price Range</h3>
        <div className="mt-2">
          <div className="flex justify-between mb-2 text-sm text-gray-600">
            <span>${localFilters.price[0]}</span>
            <span>${localFilters.price[1]}</span>
          </div>
          <div className="relative">
            <div className="h-1 bg-gray-200 rounded-full">
              <div 
                className="absolute h-1 bg-primary-500 rounded-full" 
                style={{
                  left: `${(localFilters.price[0] / 1000) * 100}%`,
                  right: `${100 - (localFilters.price[1] / 1000) * 100}%`
                }}
              ></div>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={localFilters.price[0]}
              onChange={(e) => handlePriceChange(e, 0)}
              className="absolute top-0 left-0 w-full h-1 appearance-none bg-transparent pointer-events-auto"
            />
            <input
              type="range"
              min="0"
              max="1000"
              value={localFilters.price[1]}
              onChange={(e) => handlePriceChange(e, 1)}
              className="absolute top-0 left-0 w-full h-1 appearance-none bg-transparent pointer-events-auto"
            />
          </div>
        </div>
      </div>

      {/* Star Rating Filter */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Star Rating</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center">
              <button
                onClick={() => handleRatingChange(rating)}
                className={`flex items-center space-x-2 ${
                  localFilters.rating === rating ? 'text-primary-600' : 'text-gray-500'
                } hover:text-primary-600 transition-colors duration-200`}
              >
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <FaStar
                      key={index}
                      className={`${
                        index < rating ? 'text-yellow-400' : 'text-gray-300'
                      } ${localFilters.rating === rating ? 'scale-110' : ''} transition-transform duration-200`}
                    />
                  ))}
                </div>
                <span className={`text-sm ${localFilters.rating === rating ? 'font-medium' : ''}`}>
                  {rating} {rating === 1 ? 'Star' : 'Stars'} & Above
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Amenities Filter */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Amenities</h3>
        <div className="space-y-2">
          {amenities.map((amenity) => (
            <div key={amenity.name} className="flex items-center">
              <input
                id={`amenity-${amenity.name}`}
                name={amenity.name}
                type="checkbox"
                checked={localFilters.amenities.includes(amenity.name)}
                onChange={() => handleAmenityChange(amenity.name)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label
                htmlFor={`amenity-${amenity.name}`}
                className="ml-3 flex items-center text-sm text-gray-600"
              >
                <span className="mr-2">{amenity.icon}</span>
                {amenity.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Filters */}
      <button
        onClick={() => onFilterChange({
          price: [0, 1000],
          rating: 0,
          amenities: []
        })}
        className="text-sm text-primary-600 hover:text-primary-800 font-medium"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default HotelFilter;
