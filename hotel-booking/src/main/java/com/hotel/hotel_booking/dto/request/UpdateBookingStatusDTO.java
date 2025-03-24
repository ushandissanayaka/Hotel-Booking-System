package com.hotel.hotel_booking.dto.request;

import com.hotel.hotel_booking.utils.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class UpdateBookingStatusDTO {
    private UUID userId;
    private UUID bookingId;
    private BookingStatus bookingStatus;
}
