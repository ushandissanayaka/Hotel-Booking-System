package com.hotel.hotel_booking.repository;

import com.hotel.hotel_booking.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface HotelPostRepository extends JpaRepository<Post, UUID> {

}
