// import React, { useState } from "react";
// import { Menu, X } from "lucide-react";
// import logo from "../assets/images/svg/logo.svg";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md fixed top-0 w-full z-20">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <img width={80} src={logo} alt="logo" />

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex text-gray-700 font-medium">
//           <li>
//             <a className="text-md p-0 underline" href="#">
//               Home
//             </a>
//           </li>
//           <li>
//             <a className="text-md p-0 underline" href="#">
//               About Us
//             </a>
//           </li>
//           <li>
//             <a className="text-md p-0 underline" href="#">
//               Services
//             </a>
//           </li>
//           <li>
//             <a className="text-md p-0 underline" href="#">
//               Why Us
//             </a>
//           </li>
//           <li>
//             <a className="text-md p-0 underline" href="#">
//               Contact Us
//             </a>
//           </li>
//         </ul>

//         {/* Hamburger */}
//         <div className="md:hidden">
//           <button onClick={() => setOpen(!open)}>
//             {open ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden px-4 pb-4 bg-white shadow">
//           <ul className="space-y-4 text-gray-700 font-medium">
//             <li>
//               <a className="text-md font-medium" href="#">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a className="text-md font-medium" href="#">
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a className="text-md font-medium" href="#">
//                 Services
//               </a>
//             </li>
//             <li>
//               <a className="text-md font-medium" href="#">
//                 Why Us
//               </a>
//             </li>
//             <li>
//               <a className="text-md font-medium" href="#">
//                 Contact Us
//               </a>
//             </li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/svg/logo.svg";

const menuItems = [
  { name: "Home", href: "#hero" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <img width={80} src={logo} alt="New Shiv Deckor Logo" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <a className="hover:text-gray-900" href={item.href}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 bg-white shadow">
          <ul className="space-y-4 text-gray-700 font-medium">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
