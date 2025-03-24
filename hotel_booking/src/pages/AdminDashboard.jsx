import React, {useEffect, useState} from 'react';
import {Route, Routes, useLocation, useNavigate} from 'react-router-dom';
import {motion} from 'framer-motion';
import {FaSpinner} from 'react-icons/fa';
import AdminSidebar from '../components/admin/AdminSidebar';
import BookingsList from '../components/admin/BookingsList';
import HotelForm from '../components/admin/HotelForm';
import {useAuth} from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import axios from "axios";


// Hotels Management Component
const HotelsManagement = () => {
    const [hotels, setHotels] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const {user} = useAuth();

    useEffect(() => {
        fetchHotels();
    }, []);

    const fetchHotels = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('http://localhost:8080/api/v1/posts', {
            });

            if (response.data && response.data.statusCode === 200) {
                // Map API response to our component's data structure
                const hotelsData = response.data.data.map(hotel => ({
                    id: hotel.hotelId,
                    name: hotel.hotelName,
                    location: hotel.hotelLocation,
                    description: hotel.hotelDescription,
                    price: parseFloat(hotel.hotelPerDayCost),
                    rating: parseFloat(hotel.hotelRating),
                    image: hotel.hotelImage
                }));

                setHotels(hotelsData);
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
    const handleAddHotel = () => {
        setSelectedHotel(null);
        setShowForm(true);
    };

    const handleEditHotel = (hotel) => {
        setSelectedHotel(hotel);
        setShowForm(true);
    };

    const handleDeleteHotel = async (hotelId) => {


        try {
            // Prepare the request payload
            const payload = {
                hotelId: hotelId,
                userId: user.userId
            };

            // Make DELETE request to the API
            const response = await axios.delete(
                'http://localhost:8080/api/v1/posts',
                {
                    data: payload // For DELETE requests, the body goes in the data property
                }
            );

            if (response.data && response.data.statusCode === 200) {
                // Remove the hotel from local state
                setHotels(hotels.filter(hotel => hotel.id !== hotelId));
                toast.success('Hotel deleted successfully');
            } else {
                throw new Error('Failed to delete hotel');
            }
        } catch (error) {
            console.error('Error deleting hotel:', error);
            toast.error(error.response?.data?.message || 'Failed to delete hotel');
        } finally {
            // Refresh the hotels list to ensure it's up to date
            fetchHotels();
        }
    };

    const handleSaveHotel = (hotelData) => {
        if (selectedHotel) {
            // Edit existing hotel
            setHotels(hotels.map(hotel => hotel.id === selectedHotel.id ? {...hotel, ...hotelData} : hotel));
            toast.success('Hotel updated successfully');
        } else {
            // Add new hotel
            setHotels([...hotels, hotelData]);
            toast.success('Hotel added successfully');
        }
        setShowForm(false);
        // Refresh hotels list after adding or editing
        fetchHotels();
    };

    if (showForm) {
        return (<HotelForm
            hotel={selectedHotel}
            onSave={handleSaveHotel}
            onCancel={() => setShowForm(false)}
        />);
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Hotels Management</h1>
                <button
                    onClick={handleAddHotel}
                    className="btn-primary"
                >
                    Add New Hotel
                </button>
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <FaSpinner className="text-primary-600 h-12 w-12 animate-spin"/>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hotel</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                        {hotels.map((hotel) => (
                            <motion.tr
                                key={hotel.id}
                                initial={{opacity: 0}}
                                animate={{opacity: 1}}
                                transition={{duration: 0.3}}
                            >
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="font-medium text-gray-900">{hotel.name}</div>
                                    <div className="text-sm text-gray-500 truncate max-w-xs">
                                        {hotel.description && hotel.description.substring(0, 50)}
                                        {hotel.description && hotel.description.length > 50 ? '...' : ''}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{hotel.location}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">LKR {hotel.price}.00 / day
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{hotel.rating}/5</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {hotel.image ? (
                                        <img
                                            src={hotel.image}
                                            alt={hotel.name}
                                            className="h-10 w-16 object-cover rounded"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://via.placeholder.com/160x100?text=No+Image';
                                            }}
                                        />
                                    ) : (
                                        <div
                                            className="h-10 w-16 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                                            No image
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        onClick={() => handleEditHotel(hotel)}
                                        className="text-primary-600 hover:text-primary-900 mr-4"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteHotel(hotel.id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

// Main Admin Dashboard Component
const AdminDashboard = () => {
    const {logout} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/signin');
        toast.success('Logged out successfully');
    };

    return (<div className="min-h-screen bg-gray-100">
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <AdminSidebar
                currentPath={location.pathname}
                onLogout={handleLogout}
            />

            {/* Main Content */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                <div className="container mx-auto px-6 py-8">
                    <Routes>
                        <Route path="/bookings" element={<BookingsList/>}/>
                        <Route path="/hotels" element={<HotelsManagement/>}/>
                    </Routes>
                </div>
            </main>
        </div>
    </div>);
};

export default AdminDashboard;
