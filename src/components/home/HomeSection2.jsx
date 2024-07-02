import React from "react";
import vid from "../../../assets/videos/video.mp4";
import CustomButton from "@/shared/customButton";
const HomeSection2 = () => {
  return (
    <div className="bg-blue white flex-col align-center home-second-container">
      <div className="c1">How the Assessment Works</div>
      <div className="c2">
        <video
          style={{ width: "100%", borderRadius: "8px" }}
          autoPlay
          loop
          muted
        >
          <source src={vid} type="video/mp4" />
        </video>
      </div>
      <div className="c3">
        <CustomButton className={"bg-transparent border-yellow yellow"}>
          TAKE ASSESSMENT NOW
        </CustomButton>
      </div>
    </div>
  );
};

export default HomeSection2;
