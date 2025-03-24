package com.hotel.hotel_booking.dto.response;

import com.hotel.hotel_booking.utils.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class BookingResponseDTO implements Serializable {
    private UUID bookingId;
    private UUID userId;
    private String bookingDate;
    private String checkInDate;
    private String checkOutDate;
    private int guestCount;
    private PostResponseDTO post;
    private UserResponseDTO user;
    private int roomCount;
    private UUID hotelId;
    private BookingStatus bookingStatus;
}
