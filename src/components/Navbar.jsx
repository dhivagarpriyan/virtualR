import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const navItems = [
    { label: "Features", href: "#" },
    { label: "Workflow", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Testimonials", href: "#" },
  ];

  const Toggle = () => {
    setNav(!nav);
  };

  return (
    <div className="sticky top-0  z-50 py-3 backdrop-blur-lg border border-neutral-700/80 cursor-pointer">
      <div className="container relative mx-auto px-4 text-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src={logo} alt="logo of virtualR" className="w-10 h-10 mr-2" />
            <h1>VirtualR</h1>
          </div>
          <ul className="hidden lg:flex items-center space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex items-center gap-x-6">
            <a href="#" className="py-2 px-2 border rounded-md">
              Sign in
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-2 border rounded-md"
            >
              Create an Account
            </a>
          </div>
          <div
            role="button"
            onClick={Toggle}
            className="flex items-center lg:hidden"
          >
            {nav ? <X /> : <Menu />}
          </div>
        </div>
        {nav && (
          <div className="fixed  right-0 z-20 w-full bg-neutral-800 flex flex-col justify-center items-center p-12 lg:hidden">
            <ul className="flex flex-col space-y-12 mb-6">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row items-center gap-6  ">
              <a href="#" className=" py-2 px-2 border rounded-md">
                Sign in
              </a>
              <a
                href="#"
                className=" bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-2 border rounded-md"
              >
                Create an Account
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
