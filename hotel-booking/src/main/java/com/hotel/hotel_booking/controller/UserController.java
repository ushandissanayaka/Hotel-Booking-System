package com.hotel.hotel_booking.controller;

import com.hotel.hotel_booking.dto.request.UserLoginRequestDTO;
import com.hotel.hotel_booking.dto.request.UserSignUpRequestDTO;
import com.hotel.hotel_booking.service.UserService;
import com.hotel.hotel_booking.utils.StandardResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/users")
public class UserController {
    private final UserService userService;

    @PostMapping("/sign-up")
    public ResponseEntity<StandardResponse> createUser(@RequestBody @Valid UserSignUpRequestDTO userSignUpRequestDTO) {
        return userService.createUser(userSignUpRequestDTO);
    }

    @PostMapping("/sign-in")
    public ResponseEntity<StandardResponse> signInUser(@RequestBody @Valid UserLoginRequestDTO userSignInRequestDTO) {
        return userService.signInUser(userSignInRequestDTO);
    }
}
