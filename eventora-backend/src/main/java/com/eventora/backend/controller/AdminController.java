package com.eventora.backend.controller;

import com.eventora.backend.entity.Booking;
import com.eventora.backend.entity.Contact;
import com.eventora.backend.repository.BookingRepository;
import com.eventora.backend.repository.ContactRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "${app.cors.origin:http://localhost:5173}"})
public class AdminController {

    private final BookingRepository bookingRepository;
    private final ContactRepository contactRepository;

    public AdminController(
            BookingRepository bookingRepository,
            ContactRepository contactRepository) {

        this.bookingRepository = bookingRepository;
        this.contactRepository = contactRepository;
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingRepository.findAll());
    }

    @GetMapping("/contacts")
    public ResponseEntity<List<Contact>> getAllContacts() {
        return ResponseEntity.ok(contactRepository.findAll());
    }
}