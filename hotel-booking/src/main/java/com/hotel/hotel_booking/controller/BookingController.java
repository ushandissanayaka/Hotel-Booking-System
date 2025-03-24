package com.hotel.hotel_booking.controller;

import com.hotel.hotel_booking.dto.request.CreateBookingRequestDTO;
import com.hotel.hotel_booking.dto.request.UpdateBookingStatusDTO;
import com.hotel.hotel_booking.service.BookingService;
import com.hotel.hotel_booking.utils.StandardResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {
    private final BookingService bookingService;

    @PostMapping("/create")
    public ResponseEntity<StandardResponse> create(@RequestBody @Valid CreateBookingRequestDTO createBookingRequestDTO) {
        return bookingService.createBooking(createBookingRequestDTO);
    }

    // update booking
    @PutMapping("/update")
    public ResponseEntity<StandardResponse> update(@RequestBody @Valid UpdateBookingStatusDTO dto) {
        return bookingService.updateBookingStatus(dto);
    }

    // get all bookings
    @GetMapping
    public ResponseEntity<StandardResponse> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // get booking by user id
    @GetMapping("/user/{userId}")
    public ResponseEntity<StandardResponse> getBookingByUserId(@PathVariable UUID userId) {
        return bookingService.getBookingByUserId(userId);
    }
}
