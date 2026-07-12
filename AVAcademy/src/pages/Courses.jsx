// src/pages/Courses.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  BookOpen,
  GraduationCap,
  Target,
  TrendingUp,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Crown,
  X,
  CheckCircle,
  CalendarDays,
  MessageCircle,
  Send,
  User,
  Mail,
  Phone,
  School,
} from "lucide-react";

const courses = [
  {
    id: 1,
    name: "Class 1–5",
    subjects: "All Subjects",
    features: "Foundation",
    icon: <BookOpen className="w-6 h-6" />,
    color: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    description: "Building strong foundation for young minds",
    duration: "1 Year",
    students: "200+",
  },
  {
    id: 2,
    name: "Class 6–8",
    subjects: "All Subjects",
    features: "Middle School",
    icon: <GraduationCap className="w-6 h-6" />,
    color: "from-green-400 to-green-600",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    description: "Preparing for academic excellence",
    duration: "1 Year",
    students: "180+",
  },
  {
    id: 3,
    name: "Class 9–10",
    subjects: "All Subjects",
    features: "Board Prep",
    icon: <Target className="w-6 h-6" />,
    color: "from-purple-400 to-purple-600",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    description: "Focused preparation for board exams",
    duration: "2 Years",
    students: "150+",
  },
  {
    id: 4,
    name: "Class 11 Science",
    subjects: "PCM, PCB",
    features: "JEE/NEET",
    icon: <Zap className="w-6 h-6" />,
    color: "from-red-400 to-red-600",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
    description: "Crack competitive exams with confidence",
    duration: "2 Years",
    students: "120+",
  },
  {
    id: 5,
    name: "Class 11 Commerce",
    subjects: "Accounts, Eco",
    features: "Commerce",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "from-amber-400 to-amber-600",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    description: "Master the world of business & finance",
    duration: "2 Years",
    students: "100+",
  },
  {
    id: 6,
    name: "Class 11 Arts",
    subjects: "History, Pol Sci",
    features: "Arts",
    icon: <Star className="w-6 h-6" />,
    color: "from-pink-400 to-pink-600",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    description: "Explore creativity and critical thinking",
    duration: "2 Years",
    students: "80+",
  },
  {
    id: 7,
    name: "Class 12 Science",
    subjects: "PCM, PCB",
    features: "Board + Ent.",
    icon: <Crown className="w-6 h-6" />,
    color: "from-indigo-400 to-indigo-600",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
    description: "Ultimate preparation for boards & entrance",
    duration: "1 Year",
    students: "110+",
  },
  {
    id: 8,
    name: "Class 12 Commerce",
    subjects: "Accounts, Eco",
    features: "Board + Ent.",
    icon: <Shield className="w-6 h-6" />,
    color: "from-teal-400 to-teal-600",
    bgColor: "bg-teal-500/10",
    borderColor: "border-teal-500/20",
    description: "Excel in boards and professional courses",
    duration: "1 Year",
    students: "90+",
  },
  {
    id: 9,
    name: "Class 12 Arts",
    subjects: "History, Pol Sci",
    features: "Board + Ent.",
    icon: <Sparkles className="w-6 h-6" />,
    color: "from-rose-400 to-rose-600",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20",
    description: "Achieve excellence in humanities",
    duration: "1 Year",
    students: "70+",
  },
];

const Courses = () => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    message: "",
  });

  const openBookingModal = (course) => {
    setSelectedCourse(course);
    setShowBookingModal(true);
    setBookingSubmitted(false);
    setBookingForm({
      studentName: "",
      parentName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const handleBookingChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);

    const whatsappMessage =
      `📚 *New Course Booking*\n\n` +
      `📖 *Course:* ${selectedCourse.name}\n` +
      `🎯 *Features:* ${selectedCourse.features}\n` +
      `📋 *Subjects:* ${selectedCourse.subjects}\n` +
      `👤 *Student Name:* ${bookingForm.studentName}\n` +
      `👨‍👩‍👦 *Parent Name:* ${bookingForm.parentName || "Not Provided"}\n` +
      `📧 *Email:* ${bookingForm.email}\n` +
      `📱 *Phone:* ${bookingForm.phone}\n` +
      `💬 *Message:* ${bookingForm.message || "No message"}\n\n` +
      `📍 *From:* Anvaya Vidhya Academy Website (Course Booking)`;

    const whatsappNumber = "916206561048";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const emailSubject = `Course Booking - ${selectedCourse.name} - ${bookingForm.studentName}`;
    const emailBody = `Course: ${selectedCourse.name}\nFeatures: ${selectedCourse.features}\nSubjects: ${selectedCourse.subjects}\nStudent Name: ${bookingForm.studentName}\nParent Name: ${bookingForm.parentName || "Not Provided"}\nEmail: ${bookingForm.email}\nPhone: ${bookingForm.phone}\nMessage: ${bookingForm.message || "No message"}`;
    const emailUrl = `mailto:info@anvaya.edu?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    window.open(whatsappUrl, "_blank");
    window.open(emailUrl, "_blank");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setBookingLoading(false);
    setBookingSubmitted(true);

    setTimeout(() => {
      setShowBookingModal(false);
      setBookingSubmitted(false);
      setSelectedCourse(null);
    }, 3000);
  };

  return (
    <div className="relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-full text-sm font-semibold mb-4">
          🎓 Premium Courses
        </span>
        <h1 className="text-4xl md:text-6xl font-bold">
          Our <span className="gradient-text">Courses</span>
        </h1>
        <p className="text-lg opacity-70 max-w-2xl mx-auto mt-4">
          Comprehensive curriculum designed for academic excellence and holistic
          development
        </p>
      </motion.div>

      {/* Courses Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {courses.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="group relative"
          >
            {/* Glow Effect */}
            <div
              className={`absolute -inset-0.5 bg-gradient-to-r ${c.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-500`}
            />

            {/* Card */}
            <div
              className={`relative glass-card p-7 border-2 ${c.borderColor} hover:border-transparent transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl`}
            >
              {/* Badge */}
              <div className="absolute -top-3 -right-3">
                <div
                  className={`px-3 py-1 bg-gradient-to-r ${c.color} text-white text-xs font-bold rounded-full shadow-lg`}
                >
                  {c.features}
                </div>
              </div>

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-r ${c.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {c.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold group-hover:text-[#2563EB] transition-colors duration-300">
                {c.name}
              </h3>

              <p className="text-sm opacity-70 mt-1 line-clamp-2">
                {c.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span
                  className={`text-xs px-3 py-1 rounded-full ${c.bgColor} text-[#2563EB] font-medium`}
                >
                  {c.subjects}
                </span>
              </div>

              {/* Stats */}
              <div className="mt-4 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1.5 opacity-60">
                  <Clock className="w-4 h-4" />
                  <span>{c.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 opacity-60">
                  <Users className="w-4 h-4" />
                  <span>{c.students}</span>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => openBookingModal(c)}
                className="mt-5 w-full relative overflow-hidden group/btn"
              >
                <span
                  className={`absolute inset-0 bg-gradient-to-r ${c.color} opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 rounded-full`}
                />
                <span className="relative flex items-center justify-center gap-2 btn-primary text-sm py-2.5 px-6 w-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] group-hover/btn:bg-transparent transition-all duration-300">
                  Enroll Now
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              {/* Hover Border Glow */}
              <div
                className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-${c.color.split("-")[1]}-500/30 transition-all duration-500 pointer-events-none`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="glass-card p-8 max-w-3xl mx-auto">
          <p className="text-lg font-semibold">
            🚀 <span className="gradient-text">Limited Seats Available!</span>
          </p>
          <p className="text-sm opacity-70 mt-2">
            Enroll now to secure your child's future with the best educational
            experience.
          </p>
          <button className="mt-4 btn-accent text-sm py-2.5 px-8">
            View All Courses
          </button>
        </div>
      </motion.div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => !bookingSubmitted && setShowBookingModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="glass-card p-8">
                {!bookingSubmitted ? (
                  <>
                    {/* Close Button */}
                    <button
                      onClick={() => setShowBookingModal(false)}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div
                        className={`w-16 h-16 rounded-full bg-gradient-to-r ${selectedCourse.color} flex items-center justify-center text-white mx-auto mb-3`}
                      >
                        <School className="w-8 h-8" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Enroll in{" "}
                        <span className="gradient-text">
                          {selectedCourse.name}
                        </span>
                      </h2>
                      <p className="text-sm opacity-70 mt-2">
                        {selectedCourse.description}
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 mt-3">
                        <span
                          className={`text-xs px-3 py-1 rounded-full ${selectedCourse.bgColor} text-[#2563EB] font-medium`}
                        >
                          {selectedCourse.subjects}
                        </span>
                        <span
                          className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${selectedCourse.color} text-white font-medium`}
                        >
                          {selectedCourse.features}
                        </span>
                      </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Student Name *
                          </label>
                          <input
                            type="text"
                            name="studentName"
                            placeholder="Enter student name"
                            value={bookingForm.studentName}
                            onChange={handleBookingChange}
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
                            value={bookingForm.parentName}
                            onChange={handleBookingChange}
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
                            value={bookingForm.email}
                            onChange={handleBookingChange}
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
                            value={bookingForm.phone}
                            onChange={handleBookingChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium opacity-70 block mb-1">
                          Additional Message
                        </label>
                        <textarea
                          name="message"
                          rows="2"
                          placeholder="Any specific requirements or questions..."
                          value={bookingForm.message}
                          onChange={handleBookingChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={bookingLoading}
                        className="btn-primary w-full flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {bookingLoading ? (
                          <>
                            <span className="animate-spin">⏳</span>
                            Booking...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Enroll Now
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
                      Enrollment Submitted! 🎉
                    </h2>
                    <p className="text-lg opacity-70 mt-3 max-w-md mx-auto">
                      Thank you for enrolling in {selectedCourse.name}!
                    </p>
                    <p className="text-sm opacity-50 mt-2">
                      Our team will contact you shortly to confirm the
                      admission.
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

export default Courses;
