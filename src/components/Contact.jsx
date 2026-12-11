import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const recipient = "ezekielgeoffreyizam@gmail.com";

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Let's Build Something Together</h2>
          <p>
            Have a project in mind, an opportunity, or simply want to connect?
            My inbox is always open.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Let's Talk</h3>
            <p>
              I'm always interested in meaningful conversations, exciting
              projects, and opportunities to collaborate and learn.
            </p>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div>
                <span>Email</span>
                <a href="mailto:ezekielgeoffreyizam@gmail.com">
                  ezekielgeoffreyizam@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div>
                <span>Location</span>
                <p>Jos, Plateau State, Nigeria</p>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/Geoflex-tech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://www.instagram.com/geoflex_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <Send size={18} />
            </button>

            <p className="form-note">
              Your email application will open with your message ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;