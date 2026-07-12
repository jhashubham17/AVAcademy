// src/pages/Home.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Users,
  Award,
  Clock,
  ArrowRight,
  PlayCircle,
  MapPin,
  Phone,
  Mail,
  Clock as ClockIcon,
  Send,
  Calendar,
  MessageCircle,
  User,
  ChevronRight,
  X,
  CheckCircle,
  CalendarDays,
  School,
  Sparkles,
} from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import gsap from "gsap";

// Import all section components
import About from "./About";
import Courses from "./Courses";
import Faculty from "./Faculty";
import Gallery from "./Gallery";
import Testimonials from "./Testimonials";

const Home = () => {
  const heroRef = useRef();
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoForm, setDemoForm] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    grade: "",
    subject: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
    );
  }, []);

  const handleDemoChange = (e) => {
    setDemoForm({ ...demoForm, [e.target.name]: e.target.value });
  };

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    setDemoLoading(true);

    // Prepare WhatsApp message for Demo Class
    const whatsappMessage =
      `🎓 *New Demo Class Request*\n\n` +
      `👤 *Student Name:* ${demoForm.studentName}\n` +
      `👨‍👩‍👦 *Parent Name:* ${demoForm.parentName || "Not Provided"}\n` +
      `📧 *Email:* ${demoForm.email}\n` +
      `📱 *Phone:* ${demoForm.phone}\n` +
      `📚 *Grade:* ${demoForm.grade}\n` +
      `📖 *Subject:* ${demoForm.subject || "All Subjects"}\n` +
      `📅 *Preferred Date:* ${demoForm.preferredDate || "Not Specified"}\n` +
      `⏰ *Preferred Time:* ${demoForm.preferredTime || "Not Specified"}\n` +
      `💬 *Message:* ${demoForm.message || "No message"}\n\n` +
      `📍 *From:* Anvaya Vidhya Academy Website (Demo Class Booking)`;

    // WhatsApp Number
    const whatsappNumber = "916206561048";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Email
    const emailSubject = `Demo Class Request - ${demoForm.studentName}`;
    const emailBody = `Student Name: ${demoForm.studentName}\nParent Name: ${demoForm.parentName || "Not Provided"}\nEmail: ${demoForm.email}\nPhone: ${demoForm.phone}\nGrade: ${demoForm.grade}\nSubject: ${demoForm.subject || "All Subjects"}\nPreferred Date: ${demoForm.preferredDate || "Not Specified"}\nPreferred Time: ${demoForm.preferredTime || "Not Specified"}\nMessage: ${demoForm.message || "No message"}`;
    const emailUrl = `mailto:info@anvaya.edu?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Send to WhatsApp
    window.open(whatsappUrl, "_blank");

    // Send to Email
    window.open(emailUrl, "_blank");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setDemoLoading(false);
    setDemoSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setShowDemoModal(false);
      setDemoSubmitted(false);
      setDemoForm({
        studentName: "",
        parentName: "",
        email: "",
        phone: "",
        grade: "",
        subject: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - id="home" */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-12"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,#2563EB10,transparent_60%)]" />
        <div className="container">
          <div ref={heroRef}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-[#2563EB]/20 text-[#2563EB] px-4 py-1 rounded-full text-sm font-semibold inline-block">
                Admissions Open 2026
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-4">
                Empowering Students <br />
                <span className="gradient-text">Class 1 to 12</span>
              </h1>
              <p className="text-lg opacity-70 mt-4 max-w-lg">
                Anvaya Vidhya Academy – where excellence meets innovation. Learn
                today, lead tomorrow.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/admission"
                  className="btn-primary flex items-center gap-2"
                >
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="btn-accent flex items-center gap-2"
                >
                  Free Demo <PlayCircle className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <Users className="w-8 h-8 text-[#2563EB] mx-auto mb-2" />
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-sm opacity-70">Students</div>
            </div>
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <Award className="w-8 h-8 text-[#2563EB] mx-auto mb-2" />
              <div className="text-3xl font-bold">100+</div>
              <div className="text-sm opacity-70">Board Toppers</div>
            </div>
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <BookOpen className="w-8 h-8 text-[#2563EB] mx-auto mb-2" />
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm opacity-70">Expert Teachers</div>
            </div>
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <ClockIcon className="w-8 h-8 text-[#2563EB] mx-auto mb-2" />
              <div className="text-3xl font-bold">95%</div>
              <div className="text-sm opacity-70">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20">
        <div className="container">
          <Courses />
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-20 bg-white/5 dark:bg-[#0F172A]/5">
        <div className="container">
          <Faculty />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20">
        <div className="container">
          <Gallery />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white/5 dark:bg-[#0F172A]/5">
        <div className="container">
          <ContactSection />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white/5 dark:bg-[#0F172A]/5">
        <div className="container">
          <About />
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 bg-white/5 dark:bg-[#0F172A]/5"
      >
        <div className="container">
          <Testimonials />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#2563EB]/10 to-[#F59E0B]/10">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to Start Your Journey?
          </h2>
          <Link to="/admission" className="btn-primary inline-block mt-6">
            Apply Now
          </Link>
        </div>
      </section>

      {/* Demo Class Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => !demoSubmitted && setShowDemoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="glass-card p-8">
                {/* Close Button */}
                {!demoSubmitted && (
                  <button
                    onClick={() => setShowDemoModal(false)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}

                {!demoSubmitted ? (
                  <>
                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] flex items-center justify-center text-white mx-auto mb-3">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Book Your{" "}
                        <span className="gradient-text">Free Demo</span>
                      </h2>
                      <p className="text-sm opacity-70 mt-2">
                        Experience our teaching methodology with a free demo
                        class
                      </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleDemoSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Student Name *
                          </label>
                          <input
                            type="text"
                            name="studentName"
                            placeholder="Enter student name"
                            value={demoForm.studentName}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Parent Name
                          </label>
                          <input
                            type="text"
                            name="parentName"
                            placeholder="Enter parent name"
                            value={demoForm.parentName}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={demoForm.email}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Enter phone number"
                            value={demoForm.phone}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Grade *
                          </label>
                          <select
                            name="grade"
                            value={demoForm.grade}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition appearance-none"
                            required
                          >
                            <option value="">Select Grade</option>
                            <option value="1">Class 1</option>
                            <option value="2">Class 2</option>
                            <option value="3">Class 3</option>
                            <option value="4">Class 4</option>
                            <option value="5">Class 5</option>
                            <option value="6">Class 6</option>
                            <option value="7">Class 7</option>
                            <option value="8">Class 8</option>
                            <option value="9">Class 9</option>
                            <option value="10">Class 10</option>
                            <option value="11 Science">Class 11 Science</option>
                            <option value="11 Commerce">
                              Class 11 Commerce
                            </option>
                            <option value="11 Arts">Class 11 Arts</option>
                            <option value="12 Science">Class 12 Science</option>
                            <option value="12 Commerce">
                              Class 12 Commerce
                            </option>
                            <option value="12 Arts">Class 12 Arts</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Subject
                          </label>
                          <input
                            type="text"
                            name="subject"
                            placeholder="Subject (e.g. Mathematics)"
                            value={demoForm.subject}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Preferred Date
                          </label>
                          <input
                            type="date"
                            name="preferredDate"
                            value={demoForm.preferredDate}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Preferred Time
                          </label>
                          <select
                            name="preferredTime"
                            value={demoForm.preferredTime}
                            onChange={handleDemoChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition appearance-none"
                          >
                            <option value="">Select Time</option>
                            <option value="9:00 AM">9:00 AM</option>
                            <option value="10:00 AM">10:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="12:00 PM">12:00 PM</option>
                            <option value="2:00 PM">2:00 PM</option>
                            <option value="3:00 PM">3:00 PM</option>
                            <option value="4:00 PM">4:00 PM</option>
                            <option value="5:00 PM">5:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium opacity-70 block mb-1">
                          Additional Message
                        </label>
                        <textarea
                          name="message"
                          rows="2"
                          placeholder="Any specific requirements..."
                          value={demoForm.message}
                          onChange={handleDemoChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={demoLoading}
                        className="btn-primary w-full flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {demoLoading ? (
                          <>
                            <span className="animate-spin">⏳</span>
                            Booking...
                          </>
                        ) : (
                          <>
                            <CalendarDays className="w-5 h-5" />
                            Book Demo Class
                          </>
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  // Success Screen
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold gradient-text">
                      Demo Class Booked! 🎉
                    </h2>
                    <p className="text-lg opacity-70 mt-3 max-w-md mx-auto">
                      We've received your request for a free demo class.
                    </p>
                    <p className="text-sm opacity-50 mt-2">
                      Our team will contact you shortly to confirm the schedule.
                    </p>
                    <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <p className="text-sm opacity-70">
                        <MessageCircle className="w-4 h-4 inline mr-2" />
                        Check your WhatsApp & Email for confirmation
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Contact Section Component (Inside Home Page)
const ContactSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Get In <span className="gradient-text">Touch</span>
      </h2>
      <p className="text-center opacity-70 max-w-2xl mx-auto mb-12">
        Have questions? We're here to help you. Reach out to us through any of
        the channels below.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Side - Contact Cards and Map */}
        <div className="space-y-6">
          {/* Contact Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6 text-center hover:scale-105 transition duration-300">
              <MapPin className="w-8 h-8 text-[#2563EB] mx-auto mb-3" />
              <h4 className="font-semibold">Address</h4>
              <p className="text-sm opacity-70 mt-1">
                Jaipur, Rajasthan, India
              </p>
            </div>
            <div className="glass-card p-6 text-center hover:scale-105 transition duration-300">
              <Phone className="w-8 h-8 text-[#2563EB] mx-auto mb-3" />
              <h4 className="font-semibold">Phone</h4>
              <p className="text-sm opacity-70 mt-1">+91 6206561048</p>
            </div>
            <div className="glass-card p-6 text-center hover:scale-105 transition duration-300">
              <Mail className="w-8 h-8 text-[#2563EB] mx-auto mb-3" />
              <h4 className="font-semibold">Email</h4>
              <p className="text-sm opacity-70 mt-1">info@anvaya.edu</p>
            </div>
            <div className="glass-card p-6 text-center hover:scale-105 transition duration-300">
              <ClockIcon className="w-8 h-8 text-[#2563EB] mx-auto mb-3" />
              <h4 className="font-semibold">Working Hours</h4>
              <p className="text-sm opacity-70 mt-1">Mon-Sat: 8AM - 6PM</p>
            </div>
          </div>

          {/* Google Map */}
          <div className="glass-card p-4 overflow-hidden">
            <div className="w-full h-64 rounded-xl overflow-hidden">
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
        </div>

        {/* Right Side - Contact Form, Admission Card, Quick Help */}
        <div className="space-y-6">
          {/* Contact Form */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-[#2563EB]" />
              Send us a Message
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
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
                  rows="3"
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

          {/* Admission Card & Quick Help */}
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admission">
              <div className="glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition duration-300 cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 flex items-center justify-center text-white mx-auto mb-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <h4 className="font-semibold">Admission Open</h4>
                <p className="text-sm opacity-70 mt-1">Apply Now</p>
              </div>
            </Link>
            <div className="glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition duration-300 cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 flex items-center justify-center text-white mx-auto mb-3">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h4 className="font-semibold">Quick Help</h4>
              <p className="text-sm opacity-70 mt-1">Chat with us</p>
            </div>
          </div>

          {/* Meet Counselor */}
          <div className="glass-card p-6 bg-gradient-to-r from-[#2563EB]/10 to-[#F59E0B]/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] flex items-center justify-center text-2xl text-white font-bold">
                <User className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg">Meet Our Counselor</h4>
                <p className="text-sm opacity-70">Book a free session today</p>
              </div>
              <button className="btn-primary text-sm py-2 px-5 flex items-center gap-1">
                Book Now <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
