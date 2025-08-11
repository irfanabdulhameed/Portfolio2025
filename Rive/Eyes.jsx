import React from "react";
import Rive from "@rive-app/react-canvas";

const Eyes = () => {
  return (
    <div style={{ width: "300px", height: "300px" }}>
      <Rive
        src="/Public/assets/eye.riv"
        stateMachines="State Machine 1"
        autoplay={true}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default Eyes;
