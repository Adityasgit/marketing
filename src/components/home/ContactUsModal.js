import React, { useState } from "react";
import axios from "axios";
import { Input } from "../../shared/inputField"; // Assuming a custom Input component

const ContactUsModal = ({ close }) => {
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    description: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(""); // For error handling
  const [loading, setLoading] = useState(false); // To show a loading indicator

  const handleInputChange = (key, value) => {
    setData({ ...data, [key]: value });
  };

  const validateFields = () => {
    if (!data.name || data.name.length < 3) {
      setError("Name must be at least 3 characters long.");
      return false;
    }
    if (!data.phone || !/^\d{10}$/.test(data.phone)) {
      setError("Phone must be a valid 10-digit number.");
      return false;
    }
    if (
      !data.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
      setError("Email must be a valid email address.");
      return false;
    }
    if (!data.description || data.description.length < 3) {
      setError("Description must be at least 3 characters long.");
      return false;
    }
    return true;
  };

  const sendQuery = async () => {
    setError(""); // Clear previous error
    setLoading(true); // Show loading indicator
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/marketing-business-coach/submit-query`,
        data
      );
      if (response.status === 201) {
        setSent(true); // Mark form as sent successfully
        setData({ name: "", phone: "", email: "", description: "" }); // Reset form
      }
    } catch (error) {
      console.error("Error submitting data:", error);
      setError("Failed to send your query. Please try again."); // Set error message
    } finally {
      setLoading(false); // Hide loading indicator
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateFields()) return; // Validate fields
    sendQuery(); // Trigger API call
  };

  return (
    <div className="contact-us d-flex gap-3 flex-column">
      {!sent &&
        <>
          <h2>Contact Us!</h2>
          <p>Feel free to reach out to us with any queries or concerns.</p>
        </>
      }

      {/* Conditional Rendering: Form or Thank You Message */}
      {!sent ? (
        <form onSubmit={handleSubmit} className="form">
          <div className="d-flex flex-column">
            {/* Name Field */}
            <div>
              <label>Name</label>
              <Input
                value={data.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              >
                Enter your name
              </Input>
              {error && data.name.length < 3 && (
                <p className="error-message">Name must be at least 3 characters long.</p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label>Phone</label>
              <Input
                value={data.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              >
                Enter your phone number
              </Input>
              {error && !/^\d{10}$/.test(data.phone) && (
                <p className="error-message">Phone must be a valid 10-digit number.</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label>Email</label>
              <Input
                value={data.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              >
                Enter your email
              </Input>
              {error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) && (
                <p className="error-message">Email must be valid.</p>
              )}
            </div>

            {/* Description Field */}
            <div>
              <label>Description</label>
              <Input
                type="text-area"
                value={data.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
              >
                Enter your query description
              </Input>
              {error && data.description.length < 3 && (
                <p className="error-message">Description must be at least 3 characters long.</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="white border-light-blue-CCE bg-blue-001 btn-primary"
              disabled={loading}
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </div>
        </form>
      ) : (
        <div className="thank-you-message d-flex flex-column align-items-center gap-2">
          <h3>Thank You!</h3>
          <p className="text-center">
            Your query has been successfully submitted. <br /> Our team will get back to you as soon as possible.
          </p>
          <p className="text-center">If you have further questions, feel free to contact us again.</p>
          <button
            className="white border-light-blue-CCE bg-blue-001 btn-primary"
            onClick={() => {
              close()
            }}
            style={{ padding: "0 1rem" }}
          >
            Ok
          </button>
        </div>
      )}

    </div>
  );
};

export default ContactUsModal;
