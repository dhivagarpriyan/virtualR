import React from "react";


const Footer = () => {
   const resourcesLinks = [
    { href: "#", text: "Getting Started" },
    { href: "#", text: "Documentation" },
    { href: "#", text: "Tutorials" },
    { href: "#", text: "API Reference" },
    { href: "#", text: "Community Forums" },
  ];

   const platformLinks = [
    { href: "#", text: "Features" },
    { href: "#", text: "Supported Devices" },
    { href: "#", text: "System Requirements" },
    { href: "#", text: "Downloads" },
    { href: "#", text: "Release Notes" },
  ];

   const communityLinks = [
    { href: "#", text: "Events" },
    { href: "#", text: "Meetups" },
    { href: "#", text: "Conferences" },
    { href: "#", text: "Hackathons" },
    { href: "#", text: "Jobs" },
  ];

  return (
    <div className="w-full py-8 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mx-auto gap-8">
            <ul className="flex flex-col space-y-4 mx-auto">
               {resourcesLinks.map((item,index)=>(
                <li key={index}>
                    <a href={item.href}>{item.text}</a>
                </li>
               ))}
            </ul>
             <ul className="flex flex-col space-y-4 mx-auto">
               {platformLinks.map((item,index)=>(
                <li key={index}>
                    <a href={item.href}>{item.text}</a>
                </li>
               ))}
            </ul>
             <ul className="flex flex-col space-y-4 mx-auto">
               {communityLinks.map((item,index)=>(
                <li key={index}>
                    <a href={item.href}>{item.text}</a>
                </li>
               ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
