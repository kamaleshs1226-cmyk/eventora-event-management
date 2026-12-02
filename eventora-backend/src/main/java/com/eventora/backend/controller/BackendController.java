package com.eventora.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BackendController {

    @GetMapping("/api/health")
    public String healthCheck() {
        return "EVENTORA Backend is Running Successfully!";
    }
}