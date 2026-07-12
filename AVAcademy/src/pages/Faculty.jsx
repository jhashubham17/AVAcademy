// src/pages/Faculty.jsx
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  Star,
  Heart,
  Shield,
  Sparkles,
  Clock,
} from "lucide-react";
// React Icons for social media
import {
  FaEnvelope,
  FaLinkedinIn,
  FaTwitter,
  FaShareAlt,
} from "react-icons/fa";

const facultyData = [
  {
    name: "Dr. Sharma",
    subject: "Mathematics",
    exp: "15 years",
    qualification: "Ph.D. in Mathematics",
    achievements: "3 Gold Medals",
    students: "500+",
    rating: 4.9,
    color: "from-blue-500 to-blue-700",
    lightColor: "from-blue-400 to-blue-600",
  },
  {
    name: "Prof. Verma",
    subject: "Physics",
    exp: "12 years",
    qualification: "M.Sc. Physics",
    achievements: "2 Research Papers",
    students: "450+",
    rating: 4.8,
    color: "from-purple-500 to-purple-700",
    lightColor: "from-purple-400 to-purple-600",
  },
  {
    name: "Ms. Gupta",
    subject: "Chemistry",
    exp: "10 years",
    qualification: "M.Sc. Chemistry",
    achievements: "Best Teacher Award",
    students: "400+",
    rating: 4.7,
    color: "from-green-500 to-green-700",
    lightColor: "from-green-400 to-green-600",
  },
  {
    name: "Mr. Singh",
    subject: "Biology",
    exp: "8 years",
    qualification: "M.Sc. Biology",
    achievements: "5+ Publications",
    students: "380+",
    rating: 4.6,
    color: "from-teal-500 to-teal-700",
    lightColor: "from-teal-400 to-teal-600",
  },
  {
    name: "Dr. Patel",
    subject: "Commerce",
    exp: "14 years",
    qualification: "Ph.D. Economics",
    achievements: "Corporate Experience",
    students: "420+",
    rating: 4.9,
    color: "from-amber-500 to-amber-700",
    lightColor: "from-amber-400 to-amber-600",
  },
  {
    name: "Ms. Reddy",
    subject: "English",
    exp: "9 years",
    qualification: "M.A. English",
    achievements: "Poetry Award",
    students: "360+",
    rating: 4.8,
    color: "from-rose-500 to-rose-700",
    lightColor: "from-rose-400 to-rose-600",
  },
];

const Faculty = () => {
  const [ref, inView] = useInView({ triggerOnce: true });

  return (
    <div className="relative">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-full text-sm font-semibold mb-4">
          🎓 Expert Team
        </span>
        <h1 className="text-4xl md:text-6xl font-bold">
          Our <span className="gradient-text">Faculty</span>
        </h1>
        <p className="text-lg opacity-70 max-w-2xl mx-auto mt-4">
          Learn from the best educators with years of experience and proven
          track record
        </p>
      </motion.div>

      {/* Faculty Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {facultyData.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div
                className={`absolute -inset-0.5 bg-gradient-to-r ${f.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-500`}
              />

              {/* Card */}
              <div className="relative glass-card p-7 border-2 border-white/10 hover:border-transparent transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl overflow-hidden">
                {/* Animated Gradient Background */}
                <div
                  className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${f.lightColor} opacity-0 group-hover:opacity-10 rounded-full transition-all duration-700 blur-2xl`}
                />
                <div
                  className={`absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-tr ${f.lightColor} opacity-0 group-hover:opacity-10 rounded-full transition-all duration-700 delay-100 blur-2xl`}
                />

                {/* Profile Image */}
                <div className="relative">
                  <div
                    className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${f.color} mx-auto flex items-center justify-center text-4xl text-white font-bold shadow-xl group-hover:scale-110 transition-transform duration-500 group-hover:rotate-3`}
                  >
                    {f.name.charAt(0)}
                  </div>

                  {/* Online Status */}
                  <div className="absolute bottom-1 right-1/2 translate-x-1/2 w-4 h-4 bg-green-400 rounded-full border-2 border-white shadow-lg">
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75" />
                  </div>
                </div>

                {/* Name & Subject */}
                <h3 className="text-2xl font-bold text-center mt-5 group-hover:text-[#2563EB] transition-colors duration-300">
                  {f.name}
                </h3>
                <p className="text-center text-sm font-medium text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full inline-block mx-auto mt-1">
                  {f.subject}
                </p>

                {/* Qualification & Experience */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <GraduationCap className="w-4 h-4 text-[#2563EB]" />
                    <span className="opacity-70">{f.qualification}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-[#F59E0B]" />
                    <span className="opacity-70">{f.exp} experience</span>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="mt-4 flex justify-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-[#2563EB]">
                      {f.students}
                    </div>
                    <div className="text-xs opacity-50">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-[#F59E0B]">
                      ★ {f.rating}
                    </div>
                    <div className="text-xs opacity-50">Rating</div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="mt-4 p-3 rounded-xl bg-white/5 dark:bg-[#0F172A]/20 border border-white/10">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-[#F59E0B]" />
                    <span className="opacity-70">{f.achievements}</span>
                  </div>
                </div>

                {/* Social Links - Using react-icons */}
                <div className="mt-5 flex justify-center gap-3">
                  <button className="w-9 h-9 rounded-full glass-card flex items-center justify-center transition-all duration-300 hover:bg-blue-500/20 hover:text-blue-500 hover:scale-110">
                    <FaEnvelope className="w-4 h-4" />
                  </button>
                  <button className="w-9 h-9 rounded-full glass-card flex items-center justify-center transition-all duration-300 hover:bg-blue-600/20 hover:text-blue-600 hover:scale-110">
                    <FaLinkedinIn className="w-4 h-4" />
                  </button>
                  <button className="w-9 h-9 rounded-full glass-card flex items-center justify-center transition-all duration-300 hover:bg-sky-500/20 hover:text-sky-500 hover:scale-110">
                    <FaTwitter className="w-4 h-4" />
                  </button>
                  <button className="w-9 h-9 rounded-full glass-card flex items-center justify-center transition-all duration-300 hover:bg-green-500/20 hover:text-green-500 hover:scale-110">
                    <FaShareAlt className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="glass-card p-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-[#2563EB]" />
            <p className="text-lg font-semibold">
              <span className="gradient-text">50+ Expert Faculty</span>
            </p>
          </div>
          <p className="text-sm opacity-70 mt-2">
            Each faculty member is carefully selected to provide the best
            learning experience
          </p>
          <button className="mt-4 btn-primary text-sm py-2.5 px-8">
            Meet All Teachers
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Faculty;
