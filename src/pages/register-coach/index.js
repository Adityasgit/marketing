import React from "react";
import scoreLogo from "../../../assets/svg/logo-white.svg";
import MembershipForm from "./MembershipForm.js";
import Image from "next/image";

const ComponentName = (props) => {
    return (
        <div className="register-form relative">
            <div className="form-bg-continaer">
                <div className="absolute bg-content text-center ">
                    <div className="logo round w-fit m-auto mb-4">
                        <Image src={scoreLogo} alt="" />
                    </div>
                    <h1 className="f-s-32 montserrat-semibold white form-bg-head">
                        Coach Registration
                    </h1>
                </div>
            </div>
            <div className="main-form-wrapper">
                <div className="main-form-contanier">
                    <MembershipForm></MembershipForm>
                </div>
                <div className="flex justify-center montserrat-medium main-form-footer">
                    Copyright © 2024 Your business score. All right reserved. Terms and Conditions / Privacy Policy.
                </div>

            </div>
        </div>
    );
};

export default ComponentName;
