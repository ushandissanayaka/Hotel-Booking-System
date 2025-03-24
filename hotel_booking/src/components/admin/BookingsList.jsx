import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaSearch, FaSort, FaSpinner, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const BookingsList = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortConfig, setSortConfig] = useState({ key: 'bookingDate', direction: 'desc' });
    const { user } = useAuth();

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(
                'http://localhost:8080/api/v1/bookings',
                {
                    headers: {
                        'ngrok-skip-browser-warning': 'true'
                    }
                }
            );

            if (response.data && response.data.statusCode === 200) {
                const bookingsData = response.data.data.map(booking => ({
                    id: booking.bookingId,
                    hotelId: booking.hotelId,
                    hotelName: booking.post.hotelName,
                    hotelLocation: booking.post.hotelLocation,
                    userId: booking.userId,
                    userEmail: booking.user.email,
                    bookingDate: booking.bookingDate,
                    checkIn: booking.checkInDate,
                    checkOut: booking.checkOutDate,
                    guestCount: booking.guestCount,
                    roomCount: booking.roomCount,
                    status: booking.bookingStatus.toLowerCase()
                }));

                console.log(bookingsData);

                setBookings(bookingsData);
                setFilteredBookings(bookingsData);
            } else {
                throw new Error('Unexpected response from server');
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('Failed to load bookings');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Apply filters and sorting
        let result = [...bookings];

        // Apply search
        if (searchTerm) {
            result = result.filter(booking =>
                booking.hotelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply status filter
        if (statusFilter !== 'all') {
            result = result.filter(booking => booking.status.toLowerCase() === statusFilter);
        }

        // Apply sorting
        if (sortConfig.key) {
            result.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }

        setFilteredBookings(result);
    }, [bookings, searchTerm, statusFilter, sortConfig]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleStatusFilter = (status) => {
        setStatusFilter(status);
    };

    const handleSort = (key) => {
        setSortConfig(prevConfig => ({
            key, direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    const handleApprove = async (bookingId) => {
        try {
            const payload = {
                userId: user.userId,
                bookingId: bookingId,
                bookingStatus: "CONFIRMED"
            };

            const response = await axios.put(
                'http://localhost:8080/api/v1/bookings/update',
                payload,
                {
                    headers: {
                        'ngrok-skip-browser-warning': 'true'
                    }
                }
            );

            if (response.data && response.data.statusCode === 200) {
                setBookings(bookings.map(booking =>
                    booking.id === bookingId ? {...booking, status: 'confirmed'} : booking
                ));
                toast.success('Booking approved successfully');
                fetchBookings(); // Refresh the list
            } else {
                throw new Error('Failed to approve booking');
            }
        } catch (error) {
            console.error('Error approving booking:', error);
            toast.error(error.response?.data?.message || 'Failed to approve booking');
        }
    };

    const handleCancel = async (bookingId) => {
        try {
            const payload = {
                userId: user.userId,
                bookingId: bookingId,
                bookingStatus: "CANCELLED"
            };

            const response = await axios.put(
                'http://localhost:8080/api/v1/bookings/update',
                payload,
                {
                    headers: {
                        'ngrok-skip-browser-warning': 'true'
                    }
                }
            );

            if (response.data && response.data.statusCode === 200) {
                setBookings(bookings.map(booking =>
                    booking.id === bookingId ? {...booking, status: 'cancelled'} : booking
                ));
                toast.success('Booking cancelled successfully');
                fetchBookings(); // Refresh the list
            } else {
                throw new Error('Failed to cancel booking');
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            toast.error(error.response?.data?.message || 'Failed to cancel booking');
        }
    };

    const formatDate = (dateString) => {
        const options = {year: 'numeric', month: 'short', day: 'numeric'};
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getStatusBadgeClass = (status) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'confirmed':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Booking Management</h1>
            </div>

            {/* Filter and Search */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center space-y-4 md:space-y-0">
                    <div className="flex flex-wrap gap-2">
                        {['all', 'pending', 'confirmed', 'cancelled'].map((status) => (
                            <button
                                key={status}
                                onClick={() => handleStatusFilter(status)}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${statusFilter === status ? 'bg-primary-100 text-primary-800 border-2 border-primary-300' : 'bg-gray-100 text-gray-700 border-2 border-transparent'}`}
                            >
                                {status === 'all' ? 'All Bookings' : status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FaSearch className="text-gray-400"/>
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Search by hotel or email..."
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                </div>
            </div>

            {/* Bookings Table */}
            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <FaSpinner className="text-primary-600 h-12 w-12 animate-spin"/>
                </div>
            ) : filteredBookings.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                    <h3 className="text-xl font-medium text-gray-700 mb-2">No bookings found</h3>
                    <p className="text-gray-500">Try adjusting your search or filter</p>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('bookingDate')}>
                                    Booking Date
                                    {sortConfig.key === 'bookingDate' && (
                                        <FaSort className="inline ml-1" />
                                    )}
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Guest Email
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Hotel Name
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Dates
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Guests/Rooms
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                            {filteredBookings.map((booking) => (
                                <motion.tr
                                    key={booking.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(booking.bookingDate)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {booking.userEmail}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {booking.hotelName}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {booking.guestCount} / {booking.roomCount}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(booking.status)}`}>
                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {booking.status === 'pending' && (
                                            <div className="flex space-x-2 justify-end">
                                                <button
                                                    onClick={() => handleApprove(booking.id)}
                                                    className="text-green-600 hover:text-green-900"
                                                >
                                                    <FaCheck className="inline" /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleCancel(booking.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    <FaTimes className="inline" /> Cancel
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </motion.tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingsList;
