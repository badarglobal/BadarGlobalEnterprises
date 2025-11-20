import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // New X icon
import BranchesData from "../Components/BranchesData.js";

export default function Tooltip() {
  return (
    <div className="w-full bg-[#006881] text-white py-2 shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex flex-row justify-between items-center gap-4">
        
        {/* Left Side: Contact Info */}
        <div className="flex items-center gap-2">
          {/* Address */}
          <a
            href="https://maps.app.goo.gl/ESSNb8UEe33YF1g86"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <MapPin size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {BranchesData.headOffice.address}
            </div>
          </a>

          {/* Email */}
          <a 
            href={`mailto:${BranchesData.headOffice.email}`} 
            className="flex items-center gap-2 group cursor-pointer lg:mx-30"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <Mail size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {BranchesData.headOffice.email}
            </div>
          </a>

          {/* Phone */}
          <a 
            href={`tel:${BranchesData.headOffice.phone}`} 
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <Phone size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {BranchesData.headOffice.phone}
            </div>
          </a>
        </div>  

        {/* Right Side: Social Media */}
        <div className="flex items-center gap-2">
          <a
            href={BranchesData.headOffice.socialMedia.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 p-2 rounded-full hover:bg-blue-500 transition"
          >
            <FaFacebookF size={12} />
          </a>
          <a
            href={BranchesData.headOffice.socialMedia.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 p-2 rounded-full hover:bg-black transition"
          >
            <FaXTwitter size={12} />
          </a>
          <a
            href={BranchesData.headOffice.socialMedia.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 p-2 rounded-full hover:bg-blue-400 transition"
          >
            <FaLinkedinIn size={12} />
          </a>
          <a
            href={BranchesData.headOffice.socialMedia.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 p-2 rounded-full hover:bg-pink-500 transition"
          >
            <FaInstagram size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}