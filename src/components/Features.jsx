import {
  BatteryCharging,
  BotMessageSquare,
  Fingerprint,
  GlobeLock,
  PlugZap,
  ShieldHalf,
} from "lucide-react";
import React from "react";

const Features = () => {
  const features = [
    {
      icon: <BotMessageSquare />,
      text: "Drag-and-Drop Interface",
      description:
        "Easily design and arrange your VR environments with a user-friendly drag-and-drop interface.",
    },
    {
      icon: <Fingerprint />,
      text: "Multi-Platform Compatibility",
      description:
        "Build VR applications that run seamlessly across multiple platforms, including mobile, desktop, and VR headsets.",
    },
    {
      icon: <ShieldHalf />,
      text: "Built-in Templates",
      description:
        "Jumpstart your VR projects with a variety of built-in templates for different types of applications and environments.",
    },
    {
      icon: <BatteryCharging />,
      text: "Real-Time Preview",
      description:
        "Preview your VR application in real-time as you make changes, allowing for quick iterations and adjustments.",
    },
    {
      icon: <PlugZap />,
      text: "Collaboration Tools",
      description:
        "Work together with your team in real-time on VR projects, enabling seamless collaboration and idea sharing.",
    },
    {
      icon: <GlobeLock />,
      text: "Analytics Dashboard",
      description:
        "Gain valuable insights into user interactions and behavior within your VR applications with an integrated analytics dashboard.",
    },
  ];

  return (
    <div className="w-full py-8 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-10">
          <h2 className="text-md text-center text-orange-500">Feature</h2>
          <p className="text-4xl md:text-6xl text-center">
            Easily build{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
              your code
            </span>
          </p>
          <div className=" mt-4 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mx-auto">
            {features.map((Item, index) => (
              <div className="flex space-x-4 items-start ">
                <span className="text-orange-500">{Item.icon}</span>
                <div className="flex flex-col gap-4">
                    <h3>
                        {Item.text}
                    </h3>
                    <p className="text-neutral-500 text-justify">
                        {Item.description}
                    </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
