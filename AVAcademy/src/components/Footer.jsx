// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="glass mt-20 border-t border-white/10 dark:border-white/5">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold gradient-text">Anvaya Vidhya</h3>
          <p className="text-sm opacity-70 mt-2">Learn Today • Lead Tomorrow</p>
          <div className="flex gap-3 mt-4">
            <FaFacebook className="w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <FaTwitter className="w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <FaInstagram className="w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
            <FaYoutube className="w-5 h-5 opacity-70 hover:opacity-100 cursor-pointer" />
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-2 space-y-2 text-sm opacity-70">
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/courses">Courses</Link>
            </li>
            <li>
              <Link to="/admission">Admission</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="mt-2 space-y-2 text-sm opacity-70">
            <li className="flex items-center gap-2">
              <MdPhone className="w-4 h-4" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="w-4 h-4" /> info@anvaya.edu
            </li>
            <li className="flex items-center gap-2">
              <MdLocationOn className="w-4 h-4" /> Jaipur, India
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Newsletter</h4>
          <input
            type="email"
            placeholder="Email"
            className="mt-2 w-full bg-white/10 dark:bg-[#0F172A]/40 border border-white/20 rounded-full px-4 py-2 text-sm"
          />
          <button className="mt-2 btn-primary text-sm py-2 px-6">
            Subscribe
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 dark:border-white/5 py-4 text-center text-xs opacity-60">
        &copy; 2026 Anvaya Vidhya Academy. All rights reserved.{" "}
        <Link to="/privacy">Privacy</Link> | <Link to="/terms">Terms</Link>
      </div>
    </footer>
  );
};

export default Footer;
