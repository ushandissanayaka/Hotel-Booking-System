package com.hotel.hotel_booking.repository;

import com.hotel.hotel_booking.entity.Booking;
import com.hotel.hotel_booking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BookingRepository extends JpaRepository<Booking, UUID> {
    List<Booking> findByUser(User user);
}
