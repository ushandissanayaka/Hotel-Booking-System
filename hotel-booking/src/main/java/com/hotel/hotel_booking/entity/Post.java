package com.hotel.hotel_booking.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
@Entity
public class Post {
    @Id
    @Column(unique = true, nullable = false)
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID hotelId;
    @NotNull
    private String hotelName;
    @NotNull
    private String hotelLocation;
    @NotNull
    private String hotelDescription;
    @NotNull
    private String hotelRating;
    @NotNull
    private String hotelPerDayCost;
    @NotNull
    private String hotelImage;

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Booking> bookings;
}
