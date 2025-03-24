package com.hotel.hotel_booking.service;

import com.hotel.hotel_booking.dto.request.CreateBookingRequestDTO;
import com.hotel.hotel_booking.dto.request.UpdateBookingStatusDTO;
import com.hotel.hotel_booking.dto.response.BookingResponseDTO;
import com.hotel.hotel_booking.dto.response.PostResponseDTO;
import com.hotel.hotel_booking.dto.response.UserResponseDTO;
import com.hotel.hotel_booking.entity.Booking;
import com.hotel.hotel_booking.entity.Post;
import com.hotel.hotel_booking.entity.User;
import com.hotel.hotel_booking.repository.BookingRepository;
import com.hotel.hotel_booking.repository.HotelPostRepository;
import com.hotel.hotel_booking.repository.UserRepository;
import com.hotel.hotel_booking.utils.StandardResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepository;
    private final HotelPostRepository hotelPostRepository;
    private final UserRepository userRepository;

    // get booking by id
    private static BookingResponseDTO getBookingResponseDTO(Booking booking1, User userOptional, Post booking11) {
        BookingResponseDTO bookingResponseDTO = new BookingResponseDTO();
        bookingResponseDTO.setBookingId(booking1.getBookingId());
        bookingResponseDTO.setUserId(userOptional.getId());
        bookingResponseDTO.setBookingDate(booking1.getBookingDate());
        bookingResponseDTO.setCheckInDate(booking1.getCheckInDate());
        bookingResponseDTO.setCheckOutDate(booking1.getCheckOutDate());
        bookingResponseDTO.setGuestCount(booking1.getGuestCount());
        bookingResponseDTO.setRoomCount(booking1.getRoomCount());
        bookingResponseDTO.setPost(PostResponseDTO.builder()
                .hotelName(booking11.getHotelName())
                .hotelLocation(booking11.getHotelLocation())
                .hotelDescription(booking11.getHotelDescription())
                .hotelRating(booking11.getHotelRating())
                .hotelPerDayCost(booking11.getHotelPerDayCost())
                .hotelImage(booking11.getHotelImage())
                .hotelId(booking11.getHotelId())
                .build());
        bookingResponseDTO.setUser(UserResponseDTO.builder()
                .email(booking1.getUser().getEmail())
                .userId(booking1.getUser().getId())
                .build());
        bookingResponseDTO.setHotelId(booking11.getHotelId());
        bookingResponseDTO.setBookingStatus(booking1.getBookingStatus());
        return bookingResponseDTO;
    }

    // create
    public ResponseEntity<StandardResponse> createBooking(@Valid CreateBookingRequestDTO createBookingRequestDTO) {
        if (createBookingRequestDTO == null) {
            return ResponseEntity.badRequest().body(
                    StandardResponse.builder()
                            .statusCode(400)
                            .message("Request body is required")
                            .build()
            );
        }

        User userOptional = getUserById(createBookingRequestDTO.getUserId());
        Post postOptional = getBookingById(createBookingRequestDTO.getHotelId());

        LocalDate todayDate = LocalDate.now();

        Booking booking = Booking.builder()
                .user(userOptional)
                .bookingDate(todayDate.toString())
                .checkInDate(createBookingRequestDTO.getCheckInDate())
                .checkOutDate(createBookingRequestDTO.getCheckOutDate())
                .guestCount(createBookingRequestDTO.getGuestCount())
                .roomCount(createBookingRequestDTO.getRoomCount())
                .specialRequest(createBookingRequestDTO.getSpecialRequests())
                .user(userOptional)
                .post(postOptional)
                .build();

        bookingRepository.save(booking);

        BookingResponseDTO bookingResponseDTO = new BookingResponseDTO();
        bookingResponseDTO.setBookingId(booking.getBookingId());
        bookingResponseDTO.setUserId(userOptional.getId());
        bookingResponseDTO.setBookingDate(booking.getBookingDate());
        bookingResponseDTO.setCheckInDate(booking.getCheckInDate());
        bookingResponseDTO.setCheckOutDate(booking.getCheckOutDate());
        bookingResponseDTO.setHotelId(postOptional.getHotelId());
        bookingResponseDTO.setBookingStatus(booking.getBookingStatus());

        return ResponseEntity.status(HttpStatus.CREATED).body(
                StandardResponse.builder()
                        .statusCode(HttpStatus.CREATED.value())
                        .message("Booking created successfully")
                        .data(bookingResponseDTO)
                        .build()
        );
    }

    // update booking status
    public ResponseEntity<StandardResponse> updateBookingStatus(@Valid UpdateBookingStatusDTO updateBookingStatusRequestDTO) {
        if (updateBookingStatusRequestDTO == null) {
            return ResponseEntity.badRequest().body(
                    StandardResponse.builder()
                            .statusCode(400)
                            .message("Request body is required")
                            .build()
            );
        }

        User userOptional = getUserById(updateBookingStatusRequestDTO.getUserId());

        String userRole = String.valueOf(userOptional.getRole());

        if (!userRole.equals("ADMIN")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.UNAUTHORIZED.value())
                            .message("Unauthorized access")
                            .build()
            );
        }

        Optional<Booking> bookingOptional = bookingRepository.findById(updateBookingStatusRequestDTO.getBookingId());
        if (bookingOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("Booking not found")
                            .build()
            );
        }

        Booking booking = bookingOptional.get();
        booking.setBookingStatus(updateBookingStatusRequestDTO.getBookingStatus());

        Booking booking1 = bookingRepository.save(booking);
        BookingResponseDTO bookingResponseDTO = getBookingResponseDTO(booking1, userOptional, booking1.getPost());


        return ResponseEntity.status(HttpStatus.OK).body(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("Booking status updated successfully")
                        .data(bookingResponseDTO)
                        .build()
        );
    }

    private BookingResponseDTO mapToBookingResponseDTO(Booking booking) {
        Post post = hotelPostRepository.findById(booking.getPost().getHotelId()).orElse(null);
        User user = userRepository.findById(booking.getUser().getId()).orElse(null);
        if (post == null) {
            return null;
        } else if (user != null) {
            BookingResponseDTO dto = new BookingResponseDTO();
            dto.setBookingId(booking.getBookingId());
            dto.setUserId(booking.getUser().getId());
            dto.setBookingDate(booking.getBookingDate());
            dto.setGuestCount(booking.getGuestCount());
            dto.setRoomCount(booking.getRoomCount());
            dto.setPost(PostResponseDTO.builder()
                    .hotelName(post.getHotelName())
                    .hotelLocation(post.getHotelLocation())
                    .hotelDescription(post.getHotelDescription())
                    .hotelRating(post.getHotelRating())
                    .hotelPerDayCost(post.getHotelPerDayCost())
                    .hotelImage(post.getHotelImage())
                    .hotelId(post.getHotelId())
                    .build());
            dto.setUser(UserResponseDTO.builder()
                    .email(user.getEmail())
                    .userId(user.getId())
                    .build());
            dto.setCheckInDate(booking.getCheckInDate());
            dto.setCheckOutDate(booking.getCheckOutDate());
            dto.setHotelId(booking.getPost().getHotelId());
            dto.setBookingStatus(booking.getBookingStatus());
            return dto;
        }
        return null;
    }

    // get booking by user id
    public ResponseEntity<StandardResponse> getBookingByUserId(UUID userId) {
        Optional<User> userOptional = userRepository.findById(userId);
        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("User not found")
                            .build()
            );
        }

        User user = userOptional.get();
        List<Booking> bookings = bookingRepository.findByUser(user);

        if (bookings.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("No bookings found for the user")
                            .build()
            );
        }

        List<BookingResponseDTO> bookingResponseDTOs = bookings.stream()
                .map(this::mapToBookingResponseDTO)
                .toList();

        return ResponseEntity.status(HttpStatus.OK).body(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("Bookings fetched successfully")
                        .data(bookingResponseDTOs)
                        .build()
        );
    }

    public User getUserById(UUID userId) {
        Optional<User> userOptional = userRepository.findById(userId);
        return userOptional.orElse(null);
    }

    private Post getBookingById(UUID hotelId) {
        Optional<Post> postOptional = hotelPostRepository.findById(hotelId);
        return postOptional.orElse(null);
    }

    public ResponseEntity<StandardResponse> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAll();
        if (bookings.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("No bookings found")
                            .build()
            );
        }

        List<BookingResponseDTO> bookingResponseDTOs = bookings.stream()
                .map(this::mapToBookingResponseDTO)
                .toList();

        return ResponseEntity.ok(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("All bookings fetched successfully")
                        .data(bookingResponseDTOs)
                        .build()
        );
    }


}
