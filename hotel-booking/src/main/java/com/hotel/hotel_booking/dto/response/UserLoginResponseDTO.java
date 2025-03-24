package com.hotel.hotel_booking.dto.response;

import com.hotel.hotel_booking.utils.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class UserLoginResponseDTO {
    private UUID userId;
    private String email;
    private String firstName;
    private String lastName;
    private UserRole role;
}
