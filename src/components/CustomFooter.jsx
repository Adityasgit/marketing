import Image from "next/image";
import React, { useContext } from "react";
import logo from "../../assets/svg/logo.svg";
import CustomButton from "@/shared/customButton";
import { useRouter } from "next/router";
import { RouterContext } from "@/utils/RouterContext";
const Footer = () => {
  const { push } = useRouter();
  const { setRouter } = useContext(RouterContext);
  return (
    <div className="footer">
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
          >
            CONTACT US
          </CustomButton>
          <CustomButton
            onClick={() => setRouter("getstarted")}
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
          Copyright © 2024 Your business score. All right reserved. Terms and
          Conditions / Privacy Policy.
        </div>
        <div
          className="montserrat-medium pointer"
          onClick={() => push("https://techsphere.co.in/")}
        >
          Crafted by @techsphere
        </div>
      </div>
    </div>
  );
};

export default Footer;
