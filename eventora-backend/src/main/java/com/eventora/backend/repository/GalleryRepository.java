package com.eventora.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventora.backend.entity.GalleryImage;

@Repository
public interface GalleryRepository extends JpaRepository<GalleryImage, Long> {
}