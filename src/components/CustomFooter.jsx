import Image from "next/image"
import React, { useContext,useState } from "react"
import logo from "../../assets/svg/logo.svg"
import CustomButton from "@/shared/customButton"
import { useRouter } from "next/router"
import { RouterContext } from "@/utils/RouterContext"
import BasicModal from "@/shared/BasciModal"
import ContactUsModal from "./home/ContactUsModal"
const Footer = () => {
  const { push } = useRouter()
  const { setRouter } = useContext(RouterContext)
  const [openModal, setOpenModal] = useState(false)
  return (
    <div className="footer">
      {openModal && (
        <BasicModal  open={openModal} handleClose={() => setOpenModal(false)}>
          <ContactUsModal close={() => setOpenModal(false)} />
        </BasicModal>
      )}
      <div className="footer-main flex justify-between align-center">
        <div>
          <Image
            style={{ width: "10rem", height: "8rem" }}
            src={logo}
            alt="logo"
            className="pointer"
          />
        </div>
        <div className="c12 flex">
          <CustomButton
            className={
              "blue-001 border-light-blue-CCE bg-light-blue-CCE rounded-sm montserrat-medium change"
            }
            onClick={() => setOpenModal(true)}
          >
            CONTACT US
          </CustomButton>
          <CustomButton
            onClick={() => {
              push("/assessment")
              // push("/#start")
            }}
            className={
              "blue-001 bg-transparent border-blue-001 rounded-sm montserrat-medium"
            }
          >
            TAKE ASSESSMENT NOW
          </CustomButton>
        </div>
      </div>
      <div className="footer-copyright bg-light-grey-F1F flex justify-between align-center">
        <div className="montserrat-medium">
        Copyright ©{new Date().getFullYear()} Your Business Score. All rights reserved.
        </div>
        <div
          className="montserrat-medium pointer"
          onClick={() => window.open("https://techsphere.co.in/","_blank")}
        >
          Crafted by @techsphere
        </div>
      </div>
    </div>
  )
}

export default Footer
