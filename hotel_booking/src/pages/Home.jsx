import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import HotelCard from '../components/hotels/HotelCard';
import HotelBookingModal from '../components/hotels/HotelBookingModal';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import { dummyHotels } from '../data/dummyData';
import axios from "axios";
import toast from "react-hot-toast";

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    // Fetch hotels from API
    const fetchHotels = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
            'http://localhost:8080/api/v1/posts',
            {
            }
        );

        if (response.data && response.data.statusCode === 200) {
          // Transform data to match the expected format for HotelCard
          const hotelsData = response.data.data.map(hotel => ({
            id: hotel.hotelId,
            name: hotel.hotelName,
            location: hotel.hotelLocation,
            description: hotel.hotelDescription,
            price: parseFloat(hotel.hotelPerDayCost),
            rating: parseFloat(hotel.hotelRating),
            image: hotel.hotelImage,
            amenities:  ["wifi", "pool", "breakfast", "restaurant", "parking"]// API doesn't provide amenities, initialize as empty array
          }));

          setHotels(hotelsData);
          setFilteredHotels(hotelsData);
        } else {
          throw new Error('Unexpected response from server');
        }
      } catch (error) {
        console.error('Error fetching hotels:', error);
        toast.error('Failed to load hotels');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHotels();
  }, []);

  useEffect(() => {
    // Apply search only
    let result = [...hotels];

    // Apply search
    if (searchTerm) {
      result = result.filter(hotel =>
          hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredHotels(result);
  }, [searchTerm, hotels]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleBookNow = (hotel) => {
    setSelectedHotel(hotel);
    setShowBookingModal(true);
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setSelectedHotel(null);
  };

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-sky-700 to-sky-400 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <svg className="absolute left-0 bottom-0 h-full w-full text-white transform translate-y-1/3 opacity-20" viewBox="0 0 1320 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M1320 0H0V250L1320 500V0Z" fill="currentColor" />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 animate-fade-in-down">
              Find Your Perfect Stay
            </h1>

            <div className="w-full max-w-3xl bg-white shadow-lg rounded-lg p-2 mt-6 animate-fade-in-up">
              <div className="flex flex-col md:flex-row">
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border-0 focus:ring-0 focus:outline-none rounded-lg text-gray-800 placeholder-gray-400"  placeholder="Search hotels by name, location or amenities..."
                      value={searchTerm}
                      onChange={handleSearch}
                  />
                </div>
                <button className="mt-2 md:mt-0 md:ml-2 bg-gradient-to-r from-sky-600 to-sky-500 text-white font-medium py-3 px-6 rounded-lg hover:from-sky-700 hover:to-sky-600 transition-all duration-200">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {isLoading ? 'Finding hotels...' : `${filteredHotels.length} Hotels Found`}
            </h2>
          </div>

          {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <FaSpinner className="text-primary-600 h-12 w-12 animate-spin" />
              </div>
          ) : filteredHotels.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <h3 className="text-xl font-medium text-gray-700 mb-2">No hotels found</h3>
                <p className="text-gray-500">Try adjusting your search</p>
              </div>
          ) : (
              <div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredHotels.map(hotel => (
                    <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                        onBookNow={() => handleBookNow(hotel)}
                    />
                ))}
              </div>
          )}
        </div>

        {/* Booking Modal */}
        <AnimatePresence>
          {showBookingModal && selectedHotel && (
              <HotelBookingModal
                  hotel={selectedHotel}
                  isOpen={showBookingModal}
                  onClose={closeBookingModal}
              />
          )}
        </AnimatePresence>
      </div>
  );
};

export default Home;
