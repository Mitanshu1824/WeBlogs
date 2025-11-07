import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";



export default function Footer () {
    return (
        <footer className="text-black py-6 text-center mt-10">
      <p>© 2025 WeBlogs. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2">
        <FaInstagram size="1.5em"/>
        <FaFacebook size="1.5em"/>
        <FaXTwitter size="1.5em"/>
      </div>
    </footer>
    ) 
}