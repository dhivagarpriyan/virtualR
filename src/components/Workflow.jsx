import React from "react";
import code from "../assets/code.jpg";
import { CheckCircle2 } from "lucide-react";


const Workflow = () => {
  const checklistItems = [
    {
      title: "Code merge made easy",
      description:
        "Track the performance of your VR apps and gain insights into user behavior.",
    },
    {
      title: "Review code without worry",
      description:
        "Track the performance of your VR apps and gain insights into user behavior.",
    },
    {
      title: "AI Assistance to reduce time",
      description:
        "Track the performance of your VR apps and gain insights into user behavior.",
    },
    {
      title: "Share work in minutes",
      description:
        "Track the performance of your VR apps and gain insights into user behavior.",
    },
  ];

  return (
    <div className="w-full py-8 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-8">
          <h4 className="text-4xl sm:text-5xl md:text-6xl text-center">
            Accelerate your{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
              coding workflow
            </span>
          </h4>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto">
            <img src={code} alt="code" />
            <ul className="flex flex-col gap-12 mt-4 md:mt-8">
                {checklistItems.map((item,index)=>(
                    <li className="flex gap-8">
                         <span>{<CheckCircle2 className="text-green-500"/>}</span>
                         <div className="flex flex-col gap-4" >
                            <h5>
                                {item.title}
                            </h5>
                            <p className="text-neutral-500">
                                {item.description}
                            </p>
                         </div>
                    </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workflow;
