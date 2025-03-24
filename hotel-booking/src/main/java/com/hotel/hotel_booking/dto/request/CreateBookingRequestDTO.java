package com.hotel.hotel_booking.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class CreateBookingRequestDTO {
    private String checkInDate;
    private String checkOutDate;
    private int guestCount;
    private int roomCount;
    private String specialRequests;
    private UUID userId;
    private UUID hotelId;
}
