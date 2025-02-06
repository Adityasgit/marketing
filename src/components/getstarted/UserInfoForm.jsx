import React, { useContext, useEffect, useState } from "react"
import Input from "../../shared/inputField"
import FormInput from "../../shared/FormInput"

import { UserContext } from "@/utils/UserContext"
import { useCookies } from "react-cookie"

const UserInfoForm = ({ error }) => {
  const { setUserInfo, getUser } = useContext(UserContext)
  const [cookies] = useCookies(["user"])
  const [firstName, setFirstName] = useState(cookies["user"]?.firstName || "")
  const [lastName, setLastName] = useState(cookies["user"]?.lastName || "")
  const [mobileNumber, setmobileNumber] = useState(
    cookies["user"]?.mobileNumber || "91"
  )
  const [emailAddress, setEmailAddress] = useState(
    cookies["user"]?.emailAddress || ""
  )

  useEffect(() => {
    setUserInfo({
      ...getUser,
      firstName,
      lastName,
      mobileNumber,
      emailAddress
    })
  }, [firstName, lastName, mobileNumber, emailAddress])

  return (
    <div className="main-form flex-col">
      <div className="form-name w-full">
        <h5>1. What&#39;s your name? *</h5>
        <div className="flex w-full justify-between" style={{ gap: "1rem" }}>
          <div>
            <span>First Name</span>
            <Input
              value={firstName}
              place
              onChange={(e) => setFirstName(e.target.value)}
            >
              Jhon
            </Input>
            <div style={{ color: "red", fontSize: "0.75rem" }}>
              {error.name ? error.name : ""}
            </div>
          </div>
          <div>
            <span>Last Name</span>
            <Input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            >
              Doe
            </Input>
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
            >
              jhondoe@mail.com
            </Input>
            <div style={{ color: "red", fontSize: "0.75rem" }}>
              {error.emailAddress ? error.emailAddress : ""}
            </div>
          </div>
        </div>
      </div>
      <div className="form-phone">
        <h5>3. What&#39;s the best phone number to reach you at? *</h5>
        <div>
          <span>Phone Number</span>
          <FormInput
            value={mobileNumber}
            type="phone-advanced"
            placeholder={""}
            onChange={(e) => setmobileNumber(e)}
          />
          <div style={{ color: "red", fontSize: "0.75rem" }}>
            {error.mobileNumber ? error.mobileNumber : ""}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserInfoForm
