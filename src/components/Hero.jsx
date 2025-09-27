import React from "react";
import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"

const Hero = () => {
  return (
    <div className="w-full py-16 px-4">
      <div className=" container mx-auto">
        <div className="flex flex-col gap-8 text-center">
          <h1 className=" max-w-5xl mx-auto text-4xl md:text-5xl lg:text-6xl tracking-wide">
            VirtualR build tools{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
              for developers
            </span>
          </h1>
          <p className=" max-w-4xl text-neutral-500 text-xl mx-auto">
            Empower your creativity and bring your VR app ideas to life with our
            intuitive development tools. Get started today and turn your
            imagination into immersive reality!
          </p>
          <div className="flex justify-center items-center space-x-4 mx-auto">
            <button className=" text-sm md:text-md py-2 px-3 bg-gradient-to-r from-orange-500 to-orange-800 rounded-md border">
              Start for Free
            </button>
            <button className=" text-sm md:text-md py-2 px-3 border rounded-md">
              Documentation
            </button>
          </div>
          <div className="w-full md:max-w-5xl grid grid-cols-1 md:grid-cols-2 mx-auto gap-8 items-center">
            <video
              autoPlay
              loop
              muted
              className="rounded-lg  border border-orange-700 shadow-sm shadow-orange-400 "
            >
              <source src={video1} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <video
              autoPlay
              loop
              muted
              className="rounded-lg  border border-orange-700 shadow-sm shadow-orange-400 "
            >
              <source src={video2} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
