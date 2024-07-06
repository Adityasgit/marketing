import CustomButton from "@/shared/customButton";
import React from "react";

const Index = () => {
  return (
    <div className="continue-container flex bg-blue-001">
      <div className="continue-wrapper flex-col w-40 rounded-md">
        <h3 className="lora-medium">Hey there!</h3>
        <p className="generalSans-regular">
          Looks like you have an unfinished assessment saved.{" "}
          <span>Would you like to pick up where you left off?</span>
        </p>
        <div className="flex-col buttons">
          <div>
            <CustomButton className={"bg-blue-001 w-60 rounded-lg white"}>
              ABSOLUTELY
            </CustomButton>
          </div>
          <div>
            <CustomButton className={"bg-transparent border-transparent"}>
              I’ll start over
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
