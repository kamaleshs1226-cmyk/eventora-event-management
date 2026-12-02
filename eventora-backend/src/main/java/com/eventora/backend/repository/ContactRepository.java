package com.eventora.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventora.backend.entity.Contact;

public interface ContactRepository extends JpaRepository<Contact, Long> {
}