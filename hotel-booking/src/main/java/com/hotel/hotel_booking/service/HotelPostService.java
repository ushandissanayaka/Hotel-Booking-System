package com.hotel.hotel_booking.service;

import com.hotel.hotel_booking.dto.request.CreatePostRequestDTO;
import com.hotel.hotel_booking.dto.request.DeletePostRequestDTO;
import com.hotel.hotel_booking.dto.response.CreatePostResponseDTO;
import com.hotel.hotel_booking.dto.response.PostResponseDTO;
import com.hotel.hotel_booking.entity.Post;
import com.hotel.hotel_booking.entity.User;
import com.hotel.hotel_booking.repository.HotelPostRepository;
import com.hotel.hotel_booking.repository.UserRepository;
import com.hotel.hotel_booking.utils.StandardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HotelPostService {
    private final HotelPostRepository hotelPostRepository;
    private final UserRepository userRepository;

    public ResponseEntity<StandardResponse> createPost(CreatePostRequestDTO requestDTO) {
        if (requestDTO == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.BAD_REQUEST.value())
                            .message("Request body is required")
                            .build()
            );
        }

        Post hotelPost = Post.builder()
                .hotelName(requestDTO.getHotelName())
                .hotelDescription(requestDTO.getHotelDescription())
                .hotelLocation(requestDTO.getHotelLocation())
                .hotelRating(requestDTO.getHotelRating())
                .hotelPerDayCost(requestDTO.getHotelPerDayCost())
                .hotelImage(requestDTO.getHotelImage())
                .build();


        Post savedPost = hotelPostRepository.save(hotelPost);
        CreatePostResponseDTO createPostResponseDTO = CreatePostResponseDTO.builder()
                .hotelId(savedPost.getHotelId())
                .hotelName(savedPost.getHotelName())
                .hotelDescription(savedPost.getHotelDescription())
                .hotelLocation(savedPost.getHotelLocation())
                .hotelRating(savedPost.getHotelRating())
                .hotelPerDayCost(savedPost.getHotelPerDayCost())
                .hotelImage(savedPost.getHotelImage())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(
                StandardResponse.builder()
                        .statusCode(HttpStatus.CREATED.value())
                        .message("Hotel post created successfully")
                        .data(createPostResponseDTO)
                        .build()
        );
    }

    public ResponseEntity<StandardResponse> updatePost(UUID id, CreatePostRequestDTO requestDTO) {
        Optional<Post> optionalPost = hotelPostRepository.findById(id);

        if (optionalPost.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("Hotel post not found")
                            .build()
            );
        }

        Post existingPost = optionalPost.get();
        existingPost.setHotelName(requestDTO.getHotelName());
        existingPost.setHotelDescription(requestDTO.getHotelDescription());
        existingPost.setHotelLocation(requestDTO.getHotelLocation());
        existingPost.setHotelRating(requestDTO.getHotelRating());
        existingPost.setHotelPerDayCost(requestDTO.getHotelPerDayCost());
        existingPost.setHotelImage(requestDTO.getHotelImage());

        Post updatedPost = hotelPostRepository.save(existingPost);
        CreatePostResponseDTO createPostResponseDTO = CreatePostResponseDTO.builder()
                .hotelId(updatedPost.getHotelId())
                .hotelName(updatedPost.getHotelName())
                .hotelDescription(updatedPost.getHotelDescription())
                .hotelLocation(updatedPost.getHotelLocation())
                .hotelRating(updatedPost.getHotelRating())
                .hotelPerDayCost(updatedPost.getHotelPerDayCost())
                .hotelImage(updatedPost.getHotelImage())
                .build();

        return ResponseEntity.ok(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("Hotel post updated successfully")
                        .data(createPostResponseDTO)
                        .build()
        );
    }

    public ResponseEntity<StandardResponse> findAllPosts() {
        List<Post> posts = hotelPostRepository.findAll();
        if (posts.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("No posts found")
                            .build()
            );
        }

        List<PostResponseDTO> postResponseDTOs = posts.stream().map(post -> PostResponseDTO.builder()
                .hotelId(post.getHotelId())
                .hotelName(post.getHotelName())
                .hotelDescription(post.getHotelDescription())
                .hotelLocation(post.getHotelLocation())
                .hotelRating(post.getHotelRating())
                .hotelPerDayCost(post.getHotelPerDayCost())
                .hotelImage(post.getHotelImage())
                .build()).toList();

        return ResponseEntity.ok(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("All posts fetched successfully")
                        .data(postResponseDTOs)
                        .build()
        );
    }

    public ResponseEntity<StandardResponse> deletePost(DeletePostRequestDTO requestDTO) {
        Optional<Post> optionalPost = hotelPostRepository.findById(requestDTO.getHotelId());

        if (optionalPost.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("Hotel post not found")
                            .build()
            );
        }

        Optional<User> userOptional = userRepository.findById(requestDTO.getUserId());
        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.NOT_FOUND.value())
                            .message("User not found in the system")
                            .build()
            );
        }

        String userRole = String.valueOf(userOptional.get().getRole());

        if (!userRole.equals("ADMIN")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    StandardResponse.builder()
                            .statusCode(HttpStatus.UNAUTHORIZED.value())
                            .message("Unauthorized access")
                            .build()
            );
        }

        hotelPostRepository.deleteById(requestDTO.getHotelId());

        return ResponseEntity.ok(
                StandardResponse.builder()
                        .statusCode(HttpStatus.OK.value())
                        .message("Hotel post deleted successfully")
                        .build()
        );
    }
}
