import React from "react";
import Input from "../../shared/inputField";
const UserInfoForm = () => {
  return (
    <div className="main-form flex-col">
      <div className="form-name w-full">
        <h5>1. What&#39;s your name? *</h5>
        <div className="flex w-full justify-between" style={{ gap: "1rem" }}>
          <div>
            <span>First Name</span>
            <Input />
          </div>
          <div>
            <span>Last Name</span>
            <Input />
          </div>
        </div>
      </div>
      <div className="form-email">
        <h5>2. What email address should we send your report to? *</h5>
        <div>
          <div>
            <span>Email ID</span>
            <Input />
          </div>
        </div>
      </div>
      <div className="form-phone">
        <h5>3. What&#39;s the best phone number to reach you at?</h5>
        <div>
          <span>Phone Number</span>

          <Input />
        </div>
      </div>
    </div>
  );
};

export default UserInfoForm;
