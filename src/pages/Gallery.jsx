import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import "./Gallery.css";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "";
const GALLERY_API = API_BASE_URL + "/api/gallery";

// Existing sample images
const sampleImages = [
  {
    id: "sample-1",
    title: "Wedding Celebration",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    id: "sample-2",
    title: "Birthday Celebration",
    category: "Birthday",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d",
  },
  {
    id: "sample-3",
    title: "Corporate Event",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
  },
  {
    id: "sample-4",
    title: "Wedding Decoration",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
  },
  {
    id: "sample-5",
    title: "Birthday Party",
    category: "Birthday",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3",
  },
  {
    id: "sample-6",
    title: "Business Conference",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);

  // Fetch images uploaded by Admin
  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const response = await fetch(GALLERY_API);

        if (!response.ok) {
          throw new Error("Unable to fetch gallery images");
        }

        const data = await response.json();

        const images = data.map((item) => {
          const imagePath = item.imageUrl || item.imagePath;

          return {
            id: "uploaded-" + item.id,
            title: item.title || item.category || "EVENTORA Event",
            category: item.category || "Other",
            image: imagePath.startsWith("http")
              ? imagePath
              : API_BASE_URL + imagePath,
          };
        });

        setUploadedImages(images);
      } catch (error) {
        console.error("Gallery loading error:", error);
      }
    };

    fetchGalleryImages();
  }, []);

  // Combine uploaded images and sample images
  const allImages = [...uploadedImages, ...sampleImages];

  const categories = [
    "All",
    "Wedding",
    "Birthday",
    "Corporate",
    "Other",
  ];

  const filteredImages =
    activeCategory === "All"
      ? allImages
      : allImages.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="gallery-section">

      <div className="gallery-heading">
        <span>OUR MEMORIES</span>

        <h1>
          Event <span>Gallery</span>
        </h1>

        <p>
          Explore the beautiful moments and celebrations
          created by EVENTORA.
        </p>
      </div>

      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">

        {filteredImages.map((item, index) => (
          <motion.div
            className="gallery-item"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            onClick={() => setSelectedImage(item)}
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="gallery-overlay">
              <span>{item.category}</span>
            </div>
          </motion.div>
        ))}

      </div>

      {filteredImages.length === 0 && (
        <p className="gallery-empty">
          No images available in this category.
        </p>
      )}

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
          >
            <X size={28} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
};

export default Gallery;