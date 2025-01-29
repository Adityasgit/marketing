import React, { useEffect, useRef, useState } from "react";
import { Row, Col, Container, Spinner } from "react-bootstrap";
import CustomInput from "../../shared/FormInput";
import CustomButton from "../../shared/customButton";
import axios from "axios";
import { useRouter } from "next/router";

const MembershipForm = () => {
  let formData = new FormData();
  const imgref = useRef(null);
  const [addData, setAddData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    websiteURL: "",
    address: "",
    profileImage: null, // store the file here
  });
  const [error, setError] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    websiteURL: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [img, setImg] = useState("");
  const router = useRouter()

  const handleCancel = () => {
    window.location.reload();
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "image/png") {
        setError((prev) => ({
          ...prev,
          profileImage: "Only PNG images are allowed.",
        }));
        setImg(""); // Clear any previously selected image preview
        setAddData((prev) => ({ ...prev, profileImage: null })); // Clear the file
      }
      else if(file.size > 5000000) {
        setError((prev) => ({
          ...prev,
          profileImage: "Image must be less than 5MB.",
        }));
        setImg(""); // Clear preview if invalid
        setAddData((prev) => ({ ...prev, profileImage: null })); // Clear file data
      }


      else {
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
          if (img.width < 210 || img.height < 240) {
            setError((prev) => ({
              ...prev,
              profileImage: "Image must be at least 210x240 pixels.",
            }));
            setImg(""); // Clear preview if invalid
            setAddData((prev) => ({ ...prev, profileImage: null })); // Clear file data
          } else {
            setAddData((prev) => ({ ...prev, profileImage: file }));
            setError((prev) => ({ ...prev, profileImage: "" })); // Clear error if valid

            const reader = new FileReader();
            reader.onloadend = () => {
              setImg(reader.result); // Set preview if valid
            };
            reader.readAsDataURL(file);
          }
        };
      }
    }
  };

  const validation = (data) => {
    let isValid = true;
    const newError = {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      websiteURL: "",
      address: "",
    };
    if (!data.profileImage) {
      isValid = false;
      newError.profileImage = "Profile Image is required";
    }
    // Check if first and last names are filled and valid
    if (!data.firstName || data.firstName.length < 3) {
      newError.firstName = "First Name should be at least 3 characters long.";
      isValid = false;
    }
    if (!data.lastName || data.lastName.length < 3) {
      newError.lastName = "Last Name should be at least 3 characters long.";
      isValid = false;
    }

    if (!data.phone) {
      newError.phone = "Phone number is required.";
      isValid = false;
    }
    const phoneRegex =
      /^\+?(\d{1,3})?[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
    if (!data.phone || !phoneRegex.test(data.phone)) {
      newError.phone = "Please enter a valid phone number.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      newError.email = "Please enter a valid email address.";
      isValid = false;
    }
    // Check if website URL is valid
    const urlRegex =
      /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\:[0-9]{1,5})?(\/.*)?$/i;
    if (data.websiteURL && !urlRegex.test(data.websiteURL)) {
      newError.websiteURL = "Please enter a valid URL.";
      isValid = false;
    }

    // Check if address length is at least 15 characters
    if (!data.address || data.address.length < 15) {
      newError.address = "Address should be at least 15 characters long.";
      isValid = false;
    }

    setError(newError);
    return isValid;
  };



  const handleSubmit = async () => {
    setLoading(true);
    const valid = validation(addData);
    formData = new FormData();

    if (valid) {
      formData.append("profileImage", addData.profileImage);
      formData.append("firstName", addData.firstName);
      formData.append("lastName", addData.lastName);
      formData.append("mobileNumber", addData.phone);
      formData.append("emailAddress", addData.email);
      formData.append("websiteUrl", addData.websiteURL);
      formData.append("address", addData.address);

      try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/business-coach`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Data submitted successfully:", response.data);
      setAddData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        websiteURL: "",
        address: "",
        profileImage: null,
      })

      router.push("/register-coach/success")
    } catch (error) {
      console.error("Error submitting data:", error);
    }
    }

      setLoading(false);
  };

  return (
    <Container className="register-form">
      <Row>
        <Col>
          <h3 className="f-s-24 montserrat-bold main-heading">
            Fill in the details below
          </h3>
        </Col>
      </Row>
      <Row>
        <Col className="flex justify-center align-center my-5">
          <div className="flex flex-col align-center gap-3">
            <div
              onClick={() => imgref.current.click()}
              className="img-picker flex align-center justify-center"
            >
              {img ? <img src={img} alt="profile" /> : <>+</>}
            </div>
            <div className="flex flex-col align-center gap-2">
            <p>Attach profile Image</p><p style={{fontSize:"10px"}}>(upload only .png image of dimensions atleast 210x240)</p>
            </div>

            {error.profileImage && (
              <p className="error">{error.profileImage}</p>
            )}
          </div>
          <input
            type="file"
            className="file-input"
            accept="image/png"
            ref={imgref}
            onChange={handleImageChange}
          />
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <CustomInput
            name="First Name"
            value={addData.firstName}
            onChange={(e) =>
              setAddData((p) => ({ ...p, firstName: e.target.value }))
            }
            error={
              error.firstName && <p className="error">{error.firstName}</p>
            }
          >
            Enter First Name
          </CustomInput>
        </Col>
        <Col md={6}>
          <CustomInput
            name="Last Name"
            value={addData.lastName}
            onChange={(e) =>
              setAddData((p) => ({ ...p, lastName: e.target.value }))
            }
            error={error.lastName && <p className="error">{error.lastName}</p>}
          >
            Enter Last Name
          </CustomInput>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <CustomInput
            name="Contact Number"
            value={addData.phone}
            onChange={(e) =>
              setAddData((p) => ({ ...p, phone: e.target.value }))
            }
            error={error.phone && <p className="error">{error.phone}</p>}
          >
            Enter your contact number
          </CustomInput>
        </Col>
        <Col md={6}>
          <CustomInput
            name="Email"
            value={addData.email}
            onChange={(e) =>
              setAddData((p) => ({ ...p, email: e.target.value }))
            }
            error={error.email && <p className="error">{error.email}</p>}
          >
            Enter your email
          </CustomInput>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <CustomInput
            name="Website URL"
            value={addData.websiteURL}
            onChange={(e) =>
              setAddData((p) => ({ ...p, websiteURL: e.target.value }))
            }
            error={
              error.websiteURL && <p className="error">{error.websiteURL}</p>
            }
          >
            Enter your website URL
          </CustomInput>
        </Col>
        <Col md={6}>
          <CustomInput
            name="Address"
            type="text-area"
            value={addData.address}
            onChange={(e) =>
              setAddData((p) => ({ ...p, address: e.target.value }))
            }
            error={error.address && <p className="error">{error.address}</p>}
          >
            Enter your address
          </CustomInput>
        </Col>
      </Row>

      <Row className="p-3 text-right">
        <Col md="12">
          <div className="flex justify-end gap-3">
            <CustomButton
              className="flex align-center justify-center gap-2 submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading && <Spinner />} Submit
            </CustomButton>
            <CustomButton
              width="10rem"
              className="blue-0E1 common-btn bg-transparent cancel-btn"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </CustomButton>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default MembershipForm;
