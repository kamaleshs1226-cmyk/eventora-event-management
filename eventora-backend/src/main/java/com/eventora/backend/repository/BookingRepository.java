package com.eventora.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventora.backend.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

}