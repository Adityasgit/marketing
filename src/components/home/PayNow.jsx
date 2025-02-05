import React from "react"
import PayNowBg from "../../../assets/images/pay-now-bg.png"
import Image from "next/image"
import CustomButton from "@/shared/customButton"
import { useRouter } from "next/router"

const PayNow = () => {
  const router = useRouter()
  return (
    <div className="pay-now-container container">
      <Image src={PayNowBg} className="rounded" alt="" />
      <div id="start">
      <div className="heading lato-medium ">Price Details </div>
        <div className="pay-now-content">
          <p className="pay-now-text">
            You can pay now to get your business score report.
          </p>
          <h1 className="pay-now-title lato-bold">$499</h1>
          <div className="pay-now-button">
            <CustomButton
              onClick={() => window.open("https://rzp.io/rzp/PqExBxa")}
              className={" bg-blue-001 white"}
            >
              PAY & TAKE ASSESSMENT NOW
            </CustomButton>

          </div>
        </div>
      </div>
    </div>
  )
}

export default PayNow
