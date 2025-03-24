import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCalendarAlt, FaUserFriends, FaBed, FaCheckCircle } from 'react-icons/fa';
import { useBooking } from '../../contexts/BookingContext';
import toast from 'react-hot-toast';
import {useAuth} from "../../contexts/AuthContext";
import axios from "axios";

const HotelBookingModal = ({ hotel, isOpen, onClose }) => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    rooms: 1,
    specialRequests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { user } = useAuth(); // Get current user from auth context

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  const validateBookingData = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) {
      toast.error('Please select check-in and check-out dates');
      return false;
    }

    const checkInDate = new Date(bookingData.checkIn);
    const checkOutDate = new Date(bookingData.checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      toast.error('Check-in date cannot be in the past');
      return false;
    }

    if (checkOutDate <= checkInDate) {
      toast.error('Check-out date must be after check-in date');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateBookingData()) return;

    setIsSubmitting(true);

    try {
      // Create the request payload according to the backend requirements
      const payload = {
        checkInDate: bookingData.checkIn,
        checkOutDate: bookingData.checkOut,
        guestCount: parseInt(bookingData.guests),
        roomCount: parseInt(bookingData.rooms),
        specialRequests: bookingData.specialRequests,
        userId: user.userId, // Get user ID from auth context
        hotelId: hotel.id
      };

      // Make the API call
      const response = await axios.post(
          'http://localhost:8080/api/v1/bookings/create',
          payload,
          {
            headers: {
              'ngrok-skip-browser-warning': 'true',
              'Content-Type': 'application/json'
            }
          }
      );

      // Handle successful response
      if (response.data && response.data.statusCode === 201) {
        setIsSuccess(true);
        toast.success('Booking successful!');

        // After 3 seconds, close the modal
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        throw new Error('Unexpected response from server');
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error(error.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Rest of the component remains the same
  // Animation variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { opacity: 0, scale: 0.8, y: 50 }
  };

  return (
      <AnimatePresence>
        {isOpen && (
            <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                onClick={onClose}
            >
              <motion.div
                  variants={modalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="bg-white rounded-xl overflow-hidden shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]"
                  onClick={e => e.stopPropagation()}
              >
                {isSuccess ? (
                    <div className="p-8 text-center overflow-y-auto">
                      <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
                      <p className="text-gray-600 mb-6">
                        Your booking at {hotel.name} has been successfully confirmed.
                        You'll receive a confirmation email shortly.
                      </p>
                      <button
                          onClick={onClose}
                          className="btn-primary"
                      >
                        Done
                      </button>
                    </div>
                ) : (
                    <>
                      {/* Modal Header - Fixed */}
                        <div className="relative h-40 bg-gradient-to-r from-sky-600 to-green-700 flex-shrink-0">
                          <button
                              onClick={onClose}
                              className="absolute top-4 right-4 text-white hover:text-gray-200 focus:outline-none z-10"
                          >
                            <FaTimes size={24} />
                          </button>
                          <div className="absolute inset-0 flex items-center justify-center text-white z-0">
                            <h2 className="text-3xl font-bold">{hotel.name}</h2>
                          </div>
                        </div>

                      {/* Booking Form - Scrollable */}
                        <div className="flex-grow overflow-y-auto">
                          <div className="p-6">
                            <div className="space-y-6">
                              <h3 className="text-xl font-semibold text-gray-800 mb-4">Booking Details</h3>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Check-in Date
                                  </label>
                                  <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <FaCalendarAlt className="text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        name="checkIn"
                                        value={bookingData.checkIn}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="input-field pl-10"
                                        required
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Check-out Date
                                  </label>
                                  <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <FaCalendarAlt className="text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        name="checkOut"
                                        value={bookingData.checkOut}
                                        onChange={handleChange}
                                        min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                                        className="input-field pl-10"
                                        required
                                    />
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Number of Guests
                                  </label>
                                  <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <FaUserFriends className="text-gray-400" />
                                    </div>
                                    <select
                                        name="guests"
                                        value={bookingData.guests}
                                        onChange={handleChange}
                                        className="input-field pl-10"
                                    >
                                      {[1, 2, 3, 4, 5, 6].map(num => (
                                          <option key={num} value={num}>
                                            {num} {num === 1 ? 'Guest' : 'Guests'}
                                          </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Number of Rooms
                                  </label>
                                  <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <FaBed className="text-gray-400" />
                                    </div>
                                    <select
                                        name="rooms"
                                        value={bookingData.rooms}
                                        onChange={handleChange}
                                        className="input-field pl-10"
                                    >
                                      {[1, 2, 3, 4].map(num => (
                                          <option key={num} value={num}>
                                            {num} {num === 1 ? 'Room' : 'Rooms'}
                                          </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Special Requests (optional)
                                </label>
                                <textarea
                                    name="specialRequests"
                                    value={bookingData.specialRequests}
                                    onChange={handleChange}
                                    rows={3}
                                    className="input-field"
                                    placeholder="E.g. late check-in, high floor, etc."
                                ></textarea>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Modal Buttons - Fixed */}
                        <div className="p-4 border-t border-gray-200 bg-white flex-shrink-0">
                          <div className="flex justify-between">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                              Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="btn-primary"
                            >
                              {isSubmitting ? (
                                  <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                  </>
                              ) : (
                                  'Book Now'
                              )}
                            </button>
                          </div>
                        </div>
                    </>
                )}
              </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
  );
};

export default HotelBookingModal;
