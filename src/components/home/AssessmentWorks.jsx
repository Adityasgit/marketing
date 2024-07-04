import React from "react";
import vid from "../../../assets/videos/video.mp4";
import CustomButton from "@/shared/customButton";
const AssessmentWorks = () => {
  return (
    <div className="bg-blue-001 white flex-col align-center assessment-works-container">
      <h2 className="assessment-heading">How the Assessment Works</h2>
      <div className="assessment-video">
        <video
          style={{ width: "100%", borderRadius: "8px" }}
          autoPlay
          loop
          muted
        >
          <source src={vid} type="video/mp4" />
        </video>
      </div>
      <div className="assessment-button">
        <CustomButton className={"bg-transparent border-yellow-C09 yellow-C09"}>
          TAKE ASSESSMENT NOW
        </CustomButton>
      </div>
    </div>
  );
};

export default AssessmentWorks;
