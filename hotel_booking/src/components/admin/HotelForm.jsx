import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaSave, FaTimes, FaStar, FaWifi, FaCoffee, FaSwimmingPool, FaParking, FaUtensils } from 'react-icons/fa';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const HotelForm = ({ hotel, onSave, onCancel }) => {
  const isEditMode = !!hotel;
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: hotel?.name || '',
    location: hotel?.location || '',
    description: hotel?.description || '',
    price: hotel?.price || 100,
    rating: hotel?.rating || 4.0,
    image: hotel?.image || '',
    amenities: hotel?.amenities || [],
    status: hotel?.status || 'active'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableAmenities = [
    { id: 'wifi', label: 'WiFi', icon: <FaWifi /> },
    { id: 'breakfast', label: 'Breakfast', icon: <FaCoffee /> },
    { id: 'pool', label: 'Swimming Pool', icon: <FaSwimmingPool /> },
    { id: 'parking', label: 'Free Parking', icon: <FaParking /> },
    { id: 'restaurant', label: 'Restaurant', icon: <FaUtensils /> },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'amenities') {
      const amenityValue = value;
      let updatedAmenities = [...formData.amenities];

      if (checked) {
        updatedAmenities.push(amenityValue);
      } else {
        updatedAmenities = updatedAmenities.filter(item => item !== amenityValue);
      }

      setFormData(prev => ({ ...prev, amenities: updatedAmenities }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? parseFloat(value) : value
      }));
    }

    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Hotel name is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    if (!user || !user.userId) {
      newErrors.general = 'User must be logged in to create a hotel';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error(errors.general || 'Please fill all required fields correctly');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create the request payload according to backend requirements
      const payload = {
        userId: user.userId,
        hotelName: formData.name,
        hotelLocation: formData.location,
        hotelDescription: formData.description,
        hotelRating: String(formData.rating),
        hotelPerDayCost: String(formData.price),
        hotelImage: formData.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      };

      let response;

      if (isEditMode) {
        console.log(hotel.id);
        // PUT request to update existing hotel
        response = await axios.put(
            `http://localhost:8080/api/v1/posts/update/${hotel.id}`,
            payload,
            {
              
            }
        );
      } else {
        // POST request to create new hotel
        response = await axios.post(
            'http://localhost:8080/api/v1/posts/create',
            payload,
            {
              
            }
        );
      }

      if (response.data && (response.data.statusCode === 201 || response.data.statusCode === 200)) {
        // Transform the response to match our app's data structure
        const responseHotel = response.data.data;

        const updatedHotel = {
          id: responseHotel.hotelId,
          name: responseHotel.hotelName,
          location: responseHotel.hotelLocation,
          description: responseHotel.hotelDescription,
          price: parseFloat(responseHotel.hotelPerDayCost),
          rating: parseFloat(responseHotel.hotelRating),
          image: responseHotel.hotelImage,
          amenities: formData.amenities,
          status: formData.status
        };

        onSave(updatedHotel);
        toast.success(`Hotel ${isEditMode ? 'updated' : 'created'} successfully`);
      } else {
        throw new Error('Unexpected response from server');
      }
    } catch (error) {
      console.error('Error saving hotel:', error);
      toast.error(error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} hotel`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: null }));
    }
  };

  return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <button
              onClick={onCancel}
              className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
          <h1 className="text-2xl font-bold">{isEditMode ? 'Edit Hotel' : 'Add New Hotel'}</h1>
          <div className="w-20"></div> {/* Empty div for balanced layout */}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Hotel Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Hotel Name *
                  </label>
                  <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                      placeholder="Enter hotel name"
                  />
                  {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className={`input-field ${errors.location ? 'border-red-500' : ''}`}
                      placeholder="Enter hotel location"
                  />
                  {errors.location && (
                      <p className="mt-1 text-sm text-red-500">{errors.location}</p>
                  )}
                </div>

                {/* Price */}
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                    Price per Day (LKR) *
                  </label>
                  <input
                      type="number"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      min="1"
                      step="1"
                      className={`input-field ${errors.price ? 'border-red-500' : ''}`}
                      placeholder="Enter price per day"
                  />
                  {errors.price && (
                      <p className="mt-1 text-sm text-red-500">{errors.price}</p>
                  )}
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rating *
                  </label>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => handleRatingClick(star)}
                            className="text-xl focus:outline-none"
                        >
                          <FaStar
                              className={`${
                                  formData.rating >= star ? 'text-yellow-400' : 'text-gray-300'
                              } hover:text-yellow-300`}
                          />
                        </button>
                    ))}
                    <span className="ml-2 text-gray-700">({formData.rating})</span>
                  </div>
                  {errors.rating && (
                      <p className="mt-1 text-sm text-red-500">{errors.rating}</p>
                  )}
                </div>

                {/* Image URL */}
                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
                    Image URL
                  </label>
                  <input
                      type="text"
                      id="image"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Enter image URL"
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    Leave empty to use a default image
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="4"
                      className="input-field"
                      placeholder="Enter hotel description"
                  ></textarea>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amenities
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableAmenities.map((amenity) => (
                        <div key={amenity.id} className="flex items-center">
                          <input
                              type="checkbox"
                              id={`amenity-${amenity.id}`}
                              name="amenities"
                              value={amenity.id}
                              checked={formData.amenities.includes(amenity.id)}
                              onChange={handleChange}
                              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                          />
                          <label htmlFor={`amenity-${amenity.id}`} className="ml-2 text-sm text-gray-700 flex items-center">
                            <span className="mr-1">{amenity.icon}</span> {amenity.label}
                          </label>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                          type="radio"
                          id="status-active"
                          name="status"
                          value="active"
                          checked={formData.status === 'active'}
                          onChange={handleChange}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                      <label htmlFor="status-active" className="ml-2 text-sm text-gray-700">
                        Active
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                          type="radio"
                          id="status-inactive"
                          name="status"
                          value="inactive"
                          checked={formData.status === 'inactive'}
                          onChange={handleChange}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                      <label htmlFor="status-inactive" className="ml-2 text-sm text-gray-700">
                        Inactive
                      </label>
                    </div>
                  </div>
                </div>

                {/* Preview Section */}
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Image Preview</h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden h-40 bg-gray-50">
                    {formData.image ? (
                        <img
                            src={formData.image}
                            alt={formData.name || "Hotel preview"}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Found';
                            }}
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                          No image provided (default will be used)
                        </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex justify-end space-x-4 mt-8">
              <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <FaTimes className="inline mr-2" />
                Cancel
              </button>
              <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex items-center"
              >
                {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                ) : (
                    <>
                      <FaSave className="mr-2" />
                      {isEditMode ? 'Update Hotel' : 'Save Hotel'}
                    </>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default HotelForm;
