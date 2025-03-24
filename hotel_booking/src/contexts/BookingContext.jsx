import React, { createContext, useState, useContext, useEffect } from 'react';
import { dummyBookings } from '../data/dummyData';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch bookings
    const fetchBookings = async () => {
      setLoading(true);
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setBookings(dummyBookings);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Get all bookings (admin only)
  const getAllBookings = async () => {
    // In a real app, this would fetch from an API
    return bookings;
  };

  // Get user's bookings
  const getUserBookings = async (userId) => {
    // In a real app, this would filter by the actual user ID
    return bookings.filter(booking => booking.userId === 1);
  };

  // Create a new booking
  const createBooking = async (bookingData) => {
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setBookings([...bookings, newBooking]);
    return newBooking;
  };

  // Update booking status (approve or cancel)
  const updateBookingStatus = async (bookingId, status) => {
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status } : booking
    );
    
    setBookings(updatedBookings);
    return updatedBookings.find(booking => booking.id === bookingId);
  };

  // Delete a booking
  const deleteBooking = async (bookingId) => {
    setBookings(bookings.filter(booking => booking.id !== bookingId));
    return true;
  };

  return (
    <BookingContext.Provider value={{ 
      bookings,
      loading,
      getAllBookings,
      getUserBookings,
      createBooking,
      updateBookingStatus,
      deleteBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};
