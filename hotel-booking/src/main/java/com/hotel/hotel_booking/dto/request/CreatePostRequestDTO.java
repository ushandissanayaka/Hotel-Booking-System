package com.hotel.hotel_booking.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Data
public class CreatePostRequestDTO {
    private UUID userId;
    private String hotelName;
    private String hotelLocation;
    private String hotelDescription;
    private String hotelRating;
    private String hotelPerDayCost;
    private String hotelImage;
}
