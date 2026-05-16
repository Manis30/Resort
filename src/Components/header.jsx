import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50  text-[#ffffff] bg-[#202224] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        
        {/* Logo */}
        <h1 className="text-[35px] cursor-pointer hover:text-[#b89359]  font-bold ">
          NiceHotel
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden items-center text-[15px] md:gap-[60px] lg:gap-[100px] md:flex">
          <li>
            <a href="#home" className="hover:text-[#c59d5f]">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-[#c59d5f]">
              About
            </a>
          </li>

          <li>
            <a href="#amenities" className="hover:text-[#c59d5f]">
              Amenities
            </a>
          </li>

          <li>
            <a href="#gallery " className="hover:text-[#c59d5f]">
              Gallery 
            </a>
          </li>
           <li>
            <a href="#contact" className="hover:text-[#c59d5f]">
              Contact 
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t md:hidden">
          <ul className="flex flex-col gap-4 px-4 py-4">
            <li>
              <a href="#home" className="block ">
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="block "
              >
                About
              </a>
            </li>

             <li>
              <a
                href="#amenities"
                className="block "
              >
                Amenities
              </a>
            </li>
             <li>
              <a
                href="#gallery "
                className="block "
              >
                Gallery 
              </a>
            </li>
             <li>
              <a
                href="#contact"
                className="block "
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}