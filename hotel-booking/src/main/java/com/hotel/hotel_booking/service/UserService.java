package com.hotel.hotel_booking.service;

import com.hotel.hotel_booking.dto.request.UserLoginRequestDTO;
import com.hotel.hotel_booking.dto.request.UserSignUpRequestDTO;
import com.hotel.hotel_booking.dto.response.UserLoginResponseDTO;
import com.hotel.hotel_booking.dto.response.UserSignUpResponseDTO;
import com.hotel.hotel_booking.entity.User;
import com.hotel.hotel_booking.repository.UserRepository;
import com.hotel.hotel_booking.utils.StandardResponse;
import com.hotel.hotel_booking.utils.UserRole;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public ResponseEntity<StandardResponse> createUser(UserSignUpRequestDTO userSignUpRequestDTO) {
        if (userRepository.findByEmail(userSignUpRequestDTO.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(StandardResponse.builder()
                    .statusCode(HttpStatus.CONFLICT.value())
                    .message("User with email already exists")
                    .data(null)
                    .build());
        }

        User user = User.builder()
                .firstName(userSignUpRequestDTO.getFirstName())
                .lastName(userSignUpRequestDTO.getLastName())
                .password(passwordEncoder.encode(userSignUpRequestDTO.getPassword()))
                .email(userSignUpRequestDTO.getEmail())
                .role(UserRole.USER)
                .build();

        userRepository.save(user);
        UserSignUpResponseDTO userSignUpResponseDTO = UserSignUpResponseDTO.builder()
                .userId(user.getId())
                .build();

        StandardResponse response = StandardResponse.builder()
                .statusCode(HttpStatus.CREATED.value())
                .message("User created successfully")
                .data(userSignUpResponseDTO)
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    public ResponseEntity<StandardResponse> signInUser(UserLoginRequestDTO userSignInRequestDTO) {
        User user = userRepository.findByEmail((userSignInRequestDTO.getEmail()))
                .orElse(null);

        if (user != null && passwordEncoder.matches(userSignInRequestDTO.getPassword(), user.getPassword())) {
            return ResponseEntity.ok(StandardResponse.builder()
                    .statusCode(HttpStatus.OK.value())
                    .message("User signed in successfully")
                    .data(UserLoginResponseDTO.builder()
                            .userId(user.getId())
                            .email(user.getEmail())
                            .firstName(user.getFirstName())
                            .lastName(user.getLastName())
                            .role(user.getRole())
                            .build())
                    .build());
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(StandardResponse.builder()
                .statusCode(HttpStatus.UNAUTHORIZED.value())
                .message("Invalid credentials")
                .data(null)
                .build());

    }
}