// src/pages/Contact.jsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock as ClockIcon,
  Send,
  Calendar,
  MessageCircle,
  User,
  ChevronRight,
} from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import gsap from "gsap";

const Contact = () => {
  const heroRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
    );
  }, []);

  return (
    <div className="overflow-x-hidden pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative py-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,#2563EB10,transparent_60%)]" />
        <div className="container">
          <div ref={heroRef}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold">
                Get In <span className="gradient-text">Touch</span>
              </h1>
              <p className="text-lg opacity-70 mt-4 max-w-2xl mx-auto">
                Have questions? We're here to help you. Reach out to us through
                any of the channels below.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ContactCard
              icon={<MapPin className="w-6 h-6" />}
              title="Address"
              detail="Jaipur, Rajasthan, India"
              color="from-blue-500 to-blue-600"
            />
            <ContactCard
              icon={<Phone className="w-6 h-6" />}
              title="Phone"
              detail="+91 98765 43210"
              color="from-green-500 to-green-600"
            />
            <ContactCard
              icon={<Mail className="w-6 h-6" />}
              title="Email"
              detail="info@anvaya.edu"
              color="from-purple-500 to-purple-600"
            />
            <ContactCard
              icon={<ClockIcon className="w-6 h-6" />}
              title="Working Hours"
              detail="Mon-Sat: 8AM - 6PM"
              color="from-orange-500 to-orange-600"
            />
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-8">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Map and Info */}
            <div className="space-y-6">
              {/* Google Map */}
              <div className="glass-card p-4 overflow-hidden">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#2563EB]" />
                  Find Us Here
                </h3>
                <div className="w-full h-80 rounded-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.99915387847!2d75.65046536617397!3d26.885141847550225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Anvaya Vidhya Academy Location"
                  ></iframe>
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  <SocialIcon
                    icon={<FaFacebook size={22} />}
                    color="hover:bg-[#1877F2]"
                  />
                  <SocialIcon
                    icon={<FaTwitter size={22} />}
                    color="hover:bg-[#1DA1F2]"
                  />
                  <SocialIcon
                    icon={<FaInstagram size={22} />}
                    color="hover:bg-[#E4405F]"
                  />
                  <SocialIcon
                    icon={<FaYoutube size={22} />}
                    color="hover:bg-[#FF0000]"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Form and Quick Actions */}
            <div className="space-y-6">
              {/* Contact Form */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#2563EB]" />
                  Send us a Message
                </h3>
                <form
                  className="space-y-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium opacity-70 block mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium opacity-70 block mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium opacity-70 block mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Subject"
                      className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium opacity-70 block mb-1">
                      Message
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Your Message"
                      className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full text-center flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <QuickAction
                  icon={<Calendar className="w-6 h-6" />}
                  title="Admission Open"
                  description="Apply Now"
                  link="/admission"
                  color="from-amber-400 to-amber-500"
                />
                <QuickAction
                  icon={<MessageCircle className="w-6 h-6" />}
                  title="Quick Help"
                  description="Chat with us"
                  link="#"
                  color="from-emerald-400 to-emerald-500"
                />
              </div>

              {/* Meet Counselor */}
              <div className="glass-card p-6 bg-gradient-to-r from-[#2563EB]/10 to-[#F59E0B]/10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] flex items-center justify-center text-2xl text-white font-bold">
                    <User className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">Meet Our Counselor</h4>
                    <p className="text-sm opacity-70">
                      Book a free session today
                    </p>
                  </div>
                  <button className="btn-primary text-sm py-2 px-5 flex items-center gap-1">
                    Book Now <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Contact Card Component
const ContactCard = ({ icon, title, detail, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white mx-auto mb-3 group-hover:scale-110 transition duration-300`}
      >
        {icon}
      </div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm opacity-70 mt-1">{detail}</p>
    </motion.div>
  );
};

// Social Icon Component
const SocialIcon = ({ icon, color }) => {
  return (
    <a
      href="#"
      className={`w-12 h-12 rounded-full glass-card flex items-center justify-center transition duration-300 ${color} hover:text-white`}
    >
      {icon}
    </a>
  );
};

// Quick Action Component
const QuickAction = ({ icon, title, description, link, color }) => {
  return (
    <Link to={link}>
      <div
        className={`glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group`}
      >
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white mx-auto mb-3 group-hover:scale-110 transition duration-300`}
        >
          {icon}
        </div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm opacity-70 mt-1">{description}</p>
      </div>
    </Link>
  );
};

export default Contact;
