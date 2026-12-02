import { useEffect, useState } from "react";

import {
  CalendarDays,
  MessageSquare,
  Users,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Upload,
  Trash2,
  Image as ImageIcon,
} from "lucide-react";

import "./Admin.css";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/admin";
const GALLERY_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/gallery";
const IMAGE_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "";

function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [auth, setAuth] = useState(
    sessionStorage.getItem("eventoraAdminAuth")
  );

  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GALLERY FORM STATES
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Wedding");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [uploading, setUploading] = useState(false);
  const [galleryMessage, setGalleryMessage] = useState("");

  // ADMIN DATA
  const fetchAdminData = async (credentials) => {
    const headers = {
      Authorization: "Basic " + credentials,
    };

    const [bookingResponse, contactResponse] = await Promise.all([
      fetch(API_URL + "/bookings", { headers }),
      fetch(API_URL + "/contacts", { headers }),
    ]);

    if (!bookingResponse.ok || !contactResponse.ok) {
      throw new Error("Unable to load admin data.");
    }

    const bookingData = await bookingResponse.json();
    const contactData = await contactResponse.json();

    setBookings(bookingData);
    setContacts(contactData);
  };

  // FETCH GALLERY IMAGES
  const fetchGalleryImages = async () => {
    const response = await fetch(GALLERY_URL);

    if (!response.ok) {
      throw new Error("Unable to load gallery images.");
    }

    const data = await response.json();

    setGalleryImages(data);
  };

  // LOAD DASHBOARD
  useEffect(() => {
    if (!auth) return;

    const loadDashboard = async () => {
      setLoading(true);

      try {
        await fetchAdminData(auth);
      } catch (err) {
        sessionStorage.removeItem("eventoraAdminAuth");
        setAuth(null);
        setError("Session expired. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // LOAD GALLERY AFTER LOGIN
  useEffect(() => {
    if (!auth) return;

    fetchGalleryImages().catch((err) => {
      setGalleryMessage(err.message);
    });
  }, [auth]);

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const credentials = btoa(username + ":" + password);

      await fetchAdminData(credentials);

      sessionStorage.setItem("eventoraAdminAuth", credentials);

      setAuth(credentials);
      setPassword("");
    } catch (err) {
      setError("Invalid username or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    sessionStorage.removeItem("eventoraAdminAuth");

    setAuth(null);
    setBookings([]);
    setContacts([]);
    setGalleryImages([]);

    setUsername("");
    setPassword("");
    setError("");
  };

  // IMAGE PREVIEW
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setSelectedFile(file || null);

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview("");
    }
  };

  // UPLOAD IMAGE
  const handleUpload = async (e) => {
    e.preventDefault();

    setGalleryMessage("");

    if (!selectedFile || !title.trim()) {
      setGalleryMessage("Please enter a title and select an image.");
      return;
    }

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("title", title.trim());
    formData.append("category", category);

    setUploading(true);

    try {
      const response = await fetch(GALLERY_URL, {
        method: "POST",
        headers: {
          Authorization: "Basic " + auth,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
          errorData?.detail ||
          errorData?.message ||
          "Image upload failed."
        );
      }

      await response.json();

      setTitle("");
      setCategory("Wedding");
      setSelectedFile(null);
      setPreview("");

      e.target.reset();

      setGalleryMessage("Image uploaded successfully!");

      await fetchGalleryImages();

    } catch (err) {
      setGalleryMessage(err.message);
    } finally {
      setUploading(false);
    }
  };

  // DELETE IMAGE
  const handleDeleteImage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${GALLERY_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Basic " + auth,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to delete image.");
      }

      setGalleryImages((previousImages) =>
        previousImages.filter((image) => image.id !== id)
      );

      setGalleryMessage("Image deleted successfully!");

    } catch (err) {
      setGalleryMessage(err.message);
    }
  };

  // IMAGE URL
  const getImageUrl = (image) => {
    const imagePath = image.imageUrl || image.imagePath;

    if (!imagePath) return "";

    return imagePath.startsWith("http")
      ? imagePath
      : IMAGE_BASE_URL + imagePath;
  };

  // LOADING
  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loader"></div>
        <p>Loading EVENTORA...</p>
      </div>
    );
  }

  // ADMIN LOGIN
  if (!auth) {
    return (
      <section className="admin-login-section">

        <div className="admin-login-card">

          <div className="admin-login-icon">
            <LockKeyhole size={30} />
          </div>

          <span className="admin-login-brand">
            EVENTORA<span>.</span>
          </span>

          <h1>Welcome Back</h1>

          <p className="admin-login-description">
            Sign in to access your management dashboard.
          </p>

          <form onSubmit={handleLogin}>

            <label>Username</label>

            <input
              type="text"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="admin-password-field">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

            {error && (
              <div className="admin-login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="admin-login-button"
              disabled={loading}
            >
              Sign In
            </button>

          </form>

          <div className="admin-login-footer">
            EVENTORA Management Portal
          </div>

        </div>

      </section>
    );
  }

  // ADMIN DASHBOARD
  return (
    <section className="admin-section">

      {/* HEADER */}

      <div className="admin-header">

        <div>
          <span>EVENTORA MANAGEMENT</span>

          <h1>Admin Dashboard</h1>

          <p>
            Manage your bookings, customer enquiries and gallery.
          </p>
        </div>

        <button
          className="admin-logout-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

      {/* STATISTICS */}

      <div className="admin-stats">

        <div className="admin-card">
          <CalendarDays size={28} />
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="admin-card">
          <MessageSquare size={28} />
          <h3>Total Messages</h3>
          <h2>{contacts.length}</h2>
        </div>

        <div className="admin-card">
          <Users size={28} />
          <h3>Total Customers</h3>
          <h2>
            {new Set(bookings.map((booking) => booking.email)).size}
          </h2>
        </div>

      </div>

      {/* BOOKINGS */}

      <div className="admin-table-container">

        <h2>Recent Bookings</h2>

        <div className="admin-table-scroll">

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Event</th>
                <th>Date</th>
                <th>Guests</th>
              </tr>
            </thead>

            <tbody>
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.name}</td>
                    <td>{booking.email}</td>
                    <td>{booking.eventType}</td>
                    <td>{booking.eventDate}</td>
                    <td>{booking.guests}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No bookings found.</td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>

      {/* CUSTOMER MESSAGES */}

      <div className="admin-table-container">

        <h2>Customer Messages</h2>

        <div className="admin-table-scroll">

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
              </tr>
            </thead>

            <tbody>
              {contacts.length > 0 ? (
                contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td>{contact.id}</td>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.subject}</td>
                    <td>{contact.message}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No messages found.</td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>

      {/* GALLERY MANAGEMENT */}

      <div className="admin-gallery-section">

        <div className="admin-gallery-heading">

          <h2>
            <ImageIcon
              size={23}
              style={{
                display: "inline",
                verticalAlign: "middle",
                marginRight: "10px",
                color: "#d6ad60",
              }}
            />

            Gallery Management
          </h2>

          <p>
            Upload and manage EVENTORA event photographs.
            Your uploaded images will appear on the public Gallery page.
          </p>

        </div>

        {/* UPLOAD FORM */}

        <div className="admin-gallery-upload">

          <h3>Upload New Image</h3>

          <form
            className="gallery-upload-form"
            onSubmit={handleUpload}
          >

            <div className="gallery-form-group">

              <label>Image Title</label>

              <input
                type="text"
                placeholder="Enter image title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

            </div>

            <div className="gallery-form-group">

              <label>Category</label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Wedding">Wedding</option>
                <option value="Birthday">Birthday</option>
                <option value="Corporate">Corporate</option>
                <option value="Other">Other</option>
              </select>

            </div>

            <div className="gallery-form-group">

              <label>Select Image</label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                required
              />

              <small style={{ color: "#b8b8b8" }}>
                JPG, PNG or WEBP. Maximum size: 5 MB.
              </small>

            </div>

            {/* IMAGE PREVIEW */}

            {preview && (
              <div className="gallery-upload-preview">

                <img
                  src={preview}
                  alt="Selected preview"
                />

              </div>
            )}

            <button
              type="submit"
              className="gallery-upload-button"
              disabled={uploading}
            >
              <Upload
                size={17}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  marginRight: "8px",
                }}
              />

              {uploading ? "Uploading..." : "Upload Image"}
            </button>

            {galleryMessage && (
              <p className="gallery-upload-message">
                {galleryMessage}
              </p>
            )}

          </form>

        </div>

        {/* UPLOADED IMAGE COLLECTION */}

        <div className="admin-gallery-heading">

          <h2>Uploaded Images</h2>

          <p>
            Total uploaded images: {galleryImages.length}
          </p>

        </div>

        {galleryImages.length > 0 ? (

          <div className="admin-gallery-grid">

            {galleryImages.map((image) => (

              <div
                className="admin-gallery-item"
                key={image.id}
              >

                <img
                  src={getImageUrl(image)}
                  alt={image.title}
                />

                <div className="admin-gallery-item-info">

                  <h4>{image.title}</h4>

                  <span>{image.category}</span>

                  <button
                    className="admin-gallery-delete"
                    onClick={() => handleDeleteImage(image.id)}
                  >
                    <Trash2
                      size={15}
                      style={{
                        display: "inline",
                        verticalAlign: "middle",
                        marginRight: "7px",
                      }}
                    />

                    Delete Image
                  </button>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="admin-gallery-empty">
            <ImageIcon size={35} />

            <p>No uploaded images yet.</p>

            <p>Upload your first event photograph above!</p>
          </div>

        )}

      </div>

    </section>
  );
}

export default Admin;