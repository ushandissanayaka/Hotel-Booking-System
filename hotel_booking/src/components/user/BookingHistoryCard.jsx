import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaBed, FaReceipt } from 'react-icons/fa';

const BookingHistoryCard = ({ booking }) => {
  const { hotelName, checkIn, checkOut, guests, rooms, price, status, createdAt, hotelImage } = booking;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getNightsCount = () => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const diffTime = Math.abs(checkOutDate - checkInDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusColor = () => {
    switch (status) {
      case 'pending':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          border: 'border-yellow-200'
        };
      case 'approved':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-200'
        };
      case 'cancelled':
        return {
          bg: 'bg-red-100',
          text: 'text-red-800',
          border: 'border-red-200'
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-200'
        };
    }
  };

  const statusColor = getStatusColor();
  const nightsCount = getNightsCount();

  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
      >
        <div className="md:flex">
          {/* Hotel Image */}
          <div className="md:w-1/3 h-48 md:h-auto relative">
            <img
                src={hotelImage || `https://source.unsplash.com/featured/?hotel,${hotelName}`}
                alt={hotelName}
                className="w-full h-full object-cover"
            />
            <div className={`absolute top-4 left-4 ${statusColor.bg} ${statusColor.text} ${statusColor.border} border px-3 py-1 rounded-full text-xs font-semibold`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </div>
          </div>

          {/* Booking Details */}
          <div className="p-6 md:w-2/3">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{hotelName}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <FaMapMarkerAlt className="mr-1" />
                  <span>Booking ID: #{booking.id}</span>
                </div>
              </div>
              <div className="mt-2 md:mt-0 text-right">
                <div className="text-2xl font-bold text-primary-600">LKR {price * nightsCount}</div>
                <div className="text-sm text-gray-500">
                  for {nightsCount} {nightsCount === 1 ? 'night' : 'nights'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-start">
                <FaCalendarAlt className="text-gray-400 mt-1 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Check-in / Check-out</div>
                  <div className="font-medium">
                    {formatDate(checkIn)} - {formatDate(checkOut)}
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <FaUsers className="text-gray-400 mt-1 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Guests</div>
                  <div className="font-medium">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <FaBed className="text-gray-400 mt-1 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Rooms</div>
                  <div className="font-medium">
                    {rooms} {rooms === 1 ? 'Room' : 'Rooms'}
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <FaReceipt className="text-gray-400 mt-1 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Booking Date</div>
                  <div className="font-medium">
                    {formatDate(createdAt)}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-4 border-t border-gray-100">
              <div className={`${statusColor.text} text-sm font-medium mb-2 sm:mb-0`}>
                {status === 'pending' && 'Awaiting confirmation from admin'}
                {status === 'approved' && 'Your booking has been confirmed'}
                {status === 'cancelled' && 'This booking has been cancelled'}
              </div>

            </div>
          </div>
        </div>
      </motion.div>
  );
};

export default BookingHistoryCard;
