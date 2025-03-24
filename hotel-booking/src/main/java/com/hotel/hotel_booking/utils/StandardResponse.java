package com.hotel.hotel_booking.utils;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class StandardResponse {
    private int statusCode;
    private String message;
    private Object data;
}
