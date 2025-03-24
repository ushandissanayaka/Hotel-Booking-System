package com.hotel.hotel_booking.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class UserSignUpRequestDTO {
    private String firstName;
    private String lastName;
    private String password;
    private String email;
}
