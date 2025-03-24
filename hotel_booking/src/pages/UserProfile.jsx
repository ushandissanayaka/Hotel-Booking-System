import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaCalendarAlt, FaSpinner, FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import BookingHistoryCard from '../components/user/BookingHistoryCard';
import toast from 'react-hot-toast';
import axios from 'axios';

const UserProfile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user || !user.userId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await axios.get(
            `http://localhost:8080/api/v1/bookings/user/${user.userId}`,
            {
              
            }
        );

        if (response.data && response.data.statusCode === 200) {
          // Transform data to match the expected format for BookingHistoryCard
          const bookingsData = response.data.data.map(booking => ({
            id: booking.bookingId,
            hotelName: booking.post.hotelName,
            checkIn: booking.checkInDate,
            checkOut: booking.checkOutDate,
            guests: booking.guestCount,
            rooms: booking.roomCount,
            price: booking.post.hotelPerDayCost,
            status: booking.bookingStatus.toLowerCase() === 'confirmed' ? 'approved' :
                booking.bookingStatus.toLowerCase() === 'pending' ? 'pending' : 'cancelled',
            createdAt: booking.bookingDate,
            hotelImage: booking.post.hotelImage,
            userId: booking.userId,
            hotelId: booking.hotelId
          }));

          setBookings(bookingsData);
        } else {
          throw new Error('Unexpected response from server');
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
        toast.error('Failed to load your bookings');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  // Animation variants
  const tabVariants = {
    active: { borderBottom: '2px solid #0284c7', color: '#0284c7', fontWeight: 600 },
    inactive: { borderBottom: '2px solid transparent', color: '#6b7280' }
  };

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <motion.div
            initial="hidden"
            animate="visible"
            variants={pageVariants}
            className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          {/* Hero section with gradient but no avatar */}
          <div className="relative bg-gradient-to-r from-sky-600 to-green-700 py-12 px-8">
            <div className="absolute inset-0 opacity-20">
              <svg className="h-full w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" fillOpacity="1" d="M0,160L48,144C96,128,192,96,288,101.3C384,107,480,149,576,149.3C672,149,768,107,864,112C960,117,1056,171,1152,181.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              </svg>
            </div>

            <div className="relative text-center text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Welcome, {user?.name || 'Guest'}</h1>
              <p className="text-white text-opacity-90 flex justify-center items-center">
                <FaEnvelope className="mr-2" /> {user?.email || 'user@example.com'}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex justify-center px-6">
              <motion.button
                  variants={tabVariants}
                  animate={activeTab === 'profile' ? 'active' : 'inactive'}
                  onClick={() => setActiveTab('profile')}
                  className="py-4 px-6 md:px-10 focus:outline-none transition-all duration-200"
              >
              <span className="flex items-center">
                <FaUser className="mr-2" /> Profile
              </span>
              </motion.button>
              <motion.button
                  variants={tabVariants}
                  animate={activeTab === 'bookings' ? 'active' : 'inactive'}
                  onClick={() => setActiveTab('bookings')}
                  className="py-4 px-6 md:px-10 focus:outline-none transition-all duration-200"
              >
              <span className="flex items-center">
                <FaCalendarAlt className="mr-2" /> Bookings
              </span>
              </motion.button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                  {/* Profile content remains the same */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2">User Information</h2>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                        <div className="flex items-center bg-white p-4 rounded-lg border border-gray-200">
                          <FaUser className="text-sky-500 mr-3" />
                          <span className="text-gray-800 font-medium">{user?.name || 'User Name'}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                        <div className="flex items-center bg-white p-4 rounded-lg border border-gray-200">
                          <FaEnvelope className="text-sky-500 mr-3" />
                          <span className="text-gray-800 font-medium">{user?.email || 'user@example.com'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2">Your Bookings</h2>
                  </div>

                  {isLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <FaSpinner className="text-sky-600 h-12 w-12 animate-spin" />
                      </div>
                  ) : bookings.length === 0 ? (
                      <div className="text-center py-16 bg-gray-50 rounded-xl shadow-sm">
                        <FaCalendarAlt className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-4 text-lg font-medium text-gray-900">No bookings yet</h3>
                        <p className="mt-2 text-sm text-gray-500">Start your journey by booking a wonderful stay</p>
                        <div className="mt-6">
                          <Link
                              to="/home"
                              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-sky-600 to-green-600 hover:from-sky-700 hover:to-green-700"
                          >
                            <FaHome className="mr-2" />
                            Browse Hotels
                          </Link>
                        </div>
                      </div>
                  ) : (
                      <div className="space-y-8">
                        {bookings.map(booking => (
                            <BookingHistoryCard key={booking.id} booking={booking} />
                        ))}
                      </div>
                  )}
                </motion.div>
            )}
          </div>
        </motion.div>
      </div>
  );
};

export default UserProfile;
