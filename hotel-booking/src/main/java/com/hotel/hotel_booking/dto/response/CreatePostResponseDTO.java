package com.hotel.hotel_booking.dto.response;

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
public class CreatePostResponseDTO implements Serializable {
    private UUID hotelId;
    private String hotelName;
    private String hotelLocation;
    private String hotelDescription;
    private String hotelRating;
    private String hotelPerDayCost;
    private String hotelImage;
}
