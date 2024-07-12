import React, { useContext, useEffect, useState } from "react";
import Input from "../../shared/inputField";
import { UserContext } from "@/utils/UserContext";
const UserInfoForm = ({ error, errorMessage }) => {
  const { setUserInfo, getUser } = useContext(UserContext);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setmobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");

  useEffect(() => {
    setUserInfo({
      ...getUser,
      firstName,
      lastName,
      mobileNumber,
      emailAddress,
    });
  }, [firstName, lastName, mobileNumber, emailAddress]);

  return (
    <div className="main-form flex-col">
      <div className="form-name w-full">
        <h5>1. What&#39;s your name? *</h5>
        <div className="flex w-full justify-between" style={{ gap: "1rem" }}>
          <div>
            <span>First Name</span>
            <Input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <span>Last Name</span>
            <Input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="form-email">
        <h5>2. What email address should we send your report to? *</h5>
        <div>
          <div>
            <span>Email ID</span>
            <Input
              type="email"
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="form-phone">
        <h5>3. What&#39;s the best phone number to reach you at?</h5>
        <div>
          <span>Phone Number</span>

          <Input
            value={mobileNumber}
            onChange={(e) => setmobileNumber(e.target.value)}
          />
        </div>
      </div>
      <div style={{ color: "red" }}>{error ? errorMessage : ""}</div>
    </div>
  );
};

export default UserInfoForm;
