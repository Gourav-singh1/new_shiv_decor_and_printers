import React from "react";
import logo from "../assets/images/svg/logo.svg";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <img src={logo} alt="New Shiv Deckor Logo" className="mb-4" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Address</h2>
          <p>Near Star Ultrasound, Adampur Road, Agroha</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p>Email: Mehravikash524@gmail.com</p>
          <p>Phone: 85718 13416</p>
        </div>
      </div>
      <p className="text-center py-4 text-sm border-t border-gray-700">
        © 2025 New Shiv Deckor And Printers. Designed by Creative Wave.
      </p>
    </footer>
  );
};

export default Footer;
