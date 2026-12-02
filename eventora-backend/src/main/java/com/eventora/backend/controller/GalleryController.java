package com.eventora.backend.controller;

import com.eventora.backend.entity.GalleryImage;
import com.eventora.backend.repository.GalleryRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@RestController
@RequestMapping("/api/gallery")
@CrossOrigin(origins = {"http://localhost:5173", "${app.cors.origin:http://localhost:5173}"})
public class GalleryController {

    private final GalleryRepository galleryRepository;

    @Value("${app.upload.dir:uploads}")
    private String uploadDirectory;

    private static final Set<String> ALLOWED_TYPES =
            Set.of("image/jpeg", "image/png", "image/webp");

    public GalleryController(GalleryRepository galleryRepository) {
        this.galleryRepository = galleryRepository;
    }

    // Get all gallery images
    @GetMapping
    public List<GalleryImage> getAllImages() {
        return galleryRepository.findAll();
    }

    // Upload gallery image
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public GalleryImage uploadImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("category") String category) {

        if (file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image");
        }

        if (!ALLOWED_TYPES.contains(file.getContentType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPG, PNG and WEBP images are allowed");
        }

        if (title == null || title.isBlank()
                || category == null || category.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Title and category are required");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Image size must not exceed 5 MB");
        }

        try {
            Path uploadPath = Paths.get(uploadDirectory)
                    .toAbsolutePath().normalize();

            Files.createDirectories(uploadPath);

            String originalName = file.getOriginalFilename();

            String extension = originalName != null
                    && originalName.lastIndexOf(".") >= 0
                    ? originalName.substring(originalName.lastIndexOf("."))
                    : "";

            String fileName = UUID.randomUUID() + extension;

            Path filePath = uploadPath.resolve(fileName).normalize();

            if (!filePath.startsWith(uploadPath)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Invalid filename");
            }

            file.transferTo(filePath);

            String imageUrl = "/uploads/" + fileName;

            GalleryImage galleryImage =
                    new GalleryImage(title.trim(), category, imageUrl);

            return galleryRepository.save(galleryImage);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to upload image");
        }
    }

    // Delete gallery image
    @DeleteMapping("/{id}")
    public void deleteImage(@PathVariable Long id) {

        GalleryImage image = galleryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Image not found"));

        try {
            String fileName = Paths.get(image.getImageUrl())
                    .getFileName().toString();

            Path uploadPath = Paths.get(uploadDirectory)
                    .toAbsolutePath().normalize();

            Path filePath = uploadPath.resolve(fileName).normalize();

            if (!filePath.startsWith(uploadPath)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Invalid image path");
            }

            Files.deleteIfExists(filePath);

            galleryRepository.delete(image);

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to delete image");
        }
    }
}