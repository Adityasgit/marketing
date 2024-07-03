import Image from "next/image";
import React from "react";
import logo from "../../assets/svg/logo.svg";
import CustomButton from "@/shared/customButton";
const Footer = () => {
  return (
    <div className="footer">
      <div className="c1 flex justify-between align-center">
        <div>
          <Image
            style={{ width: "10rem", height: "8rem" }}
            src={logo}
            alt="logo"
          />
        </div>
        <div className="c12 flex">
          <CustomButton
            className={"blue border-light-blue bg-light-blue rounded-sm mon"}
          >
            CONTACT US
          </CustomButton>
          <CustomButton
            className={"blue bg-transparent border-blue rounded-sm mon"}
          >
            TAKE ASSESSMENT NOW
          </CustomButton>
        </div>
      </div>
      <div className="c2 bg-light-grey flex justify-between align-center">
        <div className="mon">
          Copyright © 2024 Your business score. All right reserved. Terms and
          Conditions / Privacy Policy.
        </div>
        <div className="mon">Crafted by @techsphere</div>
      </div>
    </div>
  );
};

export default Footer;
