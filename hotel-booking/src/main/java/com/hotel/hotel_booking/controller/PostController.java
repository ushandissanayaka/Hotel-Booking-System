package com.hotel.hotel_booking.controller;

import com.hotel.hotel_booking.dto.request.CreatePostRequestDTO;
import com.hotel.hotel_booking.dto.request.DeletePostRequestDTO;
import com.hotel.hotel_booking.service.HotelPostService;
import com.hotel.hotel_booking.utils.StandardResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/posts")
public class PostController {
    private final HotelPostService hotelPostService;

    @PostMapping("/create")
    public ResponseEntity<StandardResponse> createPost(@Valid @RequestBody CreatePostRequestDTO requestDTO) {
        System.out.println("Request DTO: " + requestDTO);
        return hotelPostService.createPost(requestDTO);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<StandardResponse> updatePost(
            @PathVariable UUID id,
            @Valid @RequestBody CreatePostRequestDTO requestDTO
    ) {
        return hotelPostService.updatePost(id, requestDTO);
    }

    @GetMapping
    public ResponseEntity<StandardResponse> getAllPosts() {
        return hotelPostService.findAllPosts();
    }

    @DeleteMapping
    public ResponseEntity<StandardResponse> deletePost(@Valid @RequestBody DeletePostRequestDTO requestDTO) {
        return hotelPostService.deletePost(requestDTO);
    }
}
