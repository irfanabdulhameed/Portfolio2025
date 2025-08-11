import React from "react";
import LightRays from "../../Reactbits/LightRays/LightRays";
import TextPressure from "../../Reactbits/TextPressure/TextPressure";
import Eyes from "../../Rive/Eyes";

const Mainpage = () => {
  return (
    <div className="bg-neutral-900 h-screen text-white relative flex flex-col items-center justify-center">
      <div className="fixed top-0 left-0 w-full h-full z-10 pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={2}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0.2}
          distortion={0.05}
          className="custom-rays"
        />
      </div>
      <div className="text-center pt-60">My Name is</div>
      <div style={{ position: "relative", height: "200px" }}>
        <TextPressure
          text="Irfan Abdul Hameed!"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          textColor="#ffffff"
          strokeColor="#ff0000"
          minFontSize={200}
        />
      </div>
      <Eyes />
    </div>
  );
};

export default Mainpage;
