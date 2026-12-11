import { useRef, useState } from "react";
import { ArrowUpRight, Code2, MapPin, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const PROFILE_IMAGE_KEY = "geoflex-profile-image";
const MAX_IMAGE_SIZE = 1.5 * 1024 * 1024;

function Hero() {
  const imageInputRef = useRef(null);
  const [profile, setProfile] = useState(() => {
    try {
      return {
        image: localStorage.getItem(PROFILE_IMAGE_KEY) || "",
        message: "",
      };
    } catch {
      return {
        image: "",
        message: "Photo storage is unavailable in this browser.",
      };
    }
  });
  const [isDragging, setIsDragging] = useState(false);
  const profileImage = profile.image;
  const uploadMessage = profile.message;
  const setProfileImage = (image) => {
    setProfile((current) => ({ ...current, image }));
  };
  const setUploadMessage = (message) => {
    setProfile((current) => ({ ...current, message }));
  };

  const saveProfileImage = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadMessage("Choose an image file to continue.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setUploadMessage("That image is too large. Choose an image under 1.5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setUploadMessage("The image could not be read. Please try another file.");
        return;
      }

      setProfileImage(reader.result);
      setUploadMessage("");

      try {
        localStorage.setItem(PROFILE_IMAGE_KEY, reader.result);
      } catch {
        setUploadMessage(
          "Photo preview updated, but this browser could not save it for next time."
        );
      }
    };
    reader.onerror = () => {
      setUploadMessage("The image could not be read. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const handleImageChange = (event) => {
    if (profileImage) return;

    saveProfileImage(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    if (profileImage) return;

    event.preventDefault();
    setIsDragging(false);
    saveProfileImage(event.dataTransfer.files?.[0]);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot"></span>
            SOFTWARE DEVELOPER & DIGITAL CREATOR
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Ezekiel Geoffrey
            <span className="hero-name"> Izam.</span>
          </h1>

          <h2>
            Turning Ideas Into
            <span> Digital Experiences.</span>
          </h2>

          <p className="hero-description">
            I'm an Information Technology student and software developer
            passionate about building practical digital solutions, exploring
            emerging technologies, and creating meaningful experiences through
            technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Connect
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`${import.meta.env.BASE_URL}Ezekiel_Geoffrey_Izam_CV.docx`}
              className="secondary-btn"
              download="Ezekiel_Geoffrey_Izam_CV.docx"
            >
              Download CV
              <Download size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>

            <a
              href="https://github.com/Geoflex-tech"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={16} />
            <span>Jos, Plateau State, Nigeria</span>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className={`hero-image-wrapper${isDragging ? " is-dragging" : ""}${profileImage ? " has-profile-image" : ""}`}
            onDragOver={(event) => {
              if (profileImage) return;

              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsDragging(false);
              }
            }}
            onDrop={handleDrop}
          >
            {profileImage ? (
              <>
                <img
                  className="hero-profile-image"
                  src={profileImage}
                  alt="Your profile"
                />
                <span className="profile-image-orbit" aria-hidden="true"></span>
              </>
            ) : (
              <div className="hero-image-placeholder">
                <div className="hero-code-icon">
                  <Code2 size={70} strokeWidth={1} />
                </div>
                <p>Add your photo</p>
                <span>Drop an image here or browse your device</span>
                <button
                  type="button"
                  className="profile-image-upload"
                  onClick={() => imageInputRef.current?.click()}
                >
                  Choose image
                </button>
              </div>
            )}

            <input
              ref={imageInputRef}
              className="profile-image-input"
              type="file"
              accept="image/*"
              disabled={Boolean(profileImage)}
              onChange={handleImageChange}
              aria-label="Upload a profile image"
            />

            <span className="profile-image-hint">JPG, PNG or WebP · up to 1.5 MB</span>

            <div className="floating-card card-one">
              <Code2 size={20} />
              <div>
                <strong>Developer</strong>
                <span>Creating Solutions</span>
              </div>
            </div>

            <div className="floating-card card-two">
              <span className="online-indicator"></span>
              <div>
                <strong>Always Learning</strong>
                <span>Growing Every Day</span>
              </div>
            </div>
          </div>
          {uploadMessage && (
            <p className="profile-upload-message" role="status">
              {uploadMessage}
            </p>
          )}
        </div>
      </div>

      <div className="scroll-indicator">
        <span></span>
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

export default Hero;