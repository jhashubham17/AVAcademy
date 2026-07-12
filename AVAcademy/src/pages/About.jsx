// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  BookOpen,
  TrendingUp,
  Sparkles,
  Shield,
  Globe,
  Lightbulb,
  Handshake,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true });

  const stats = [
    {
      number: "10+",
      label: "Years of Excellence",
      icon: <Award className="w-6 h-6" />,
    },
    {
      number: "1000+",
      label: "Students Empowered",
      icon: <Users className="w-6 h-6" />,
    },
    {
      number: "50+",
      label: "Expert Faculty",
      icon: <BookOpen className="w-6 h-6" />,
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: <TrendingUp className="w-6 h-6" />,
    },
  ];

  const values = [
    {
      title: "Integrity",
      description:
        "We uphold the highest standards of honesty and ethical conduct.",
      icon: <Shield className="w-6 h-6" />,
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, setting new benchmarks.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "Innovation",
      description:
        "We embrace innovation to create transformative learning experiences.",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "from-amber-500 to-amber-700",
    },
    {
      title: "Compassion",
      description:
        "We care for our students and support their holistic development.",
      icon: <Heart className="w-6 h-6" />,
      color: "from-rose-500 to-rose-700",
    },
  ];

  const achievements = [
    "🎓 100+ Board Toppers",
    "🏆 50+ Academic Awards",
    "📚 100% Exam Pass Rate",
    "⭐ 4.9/5 Student Rating",
  ];

  return (
    <div className="relative">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2563EB]/3 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="container py-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-full text-sm font-semibold mb-4">
            📖 About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-bold">
            About <span className="gradient-text">Anvaya</span>
          </h1>
          <p className="text-lg opacity-70 max-w-2xl mx-auto mt-4">
            We are a premier educational institution shaping future leaders with
            holistic learning and innovative teaching methodologies.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold gradient-text">
                {stat.number}
              </div>
              <div className="text-sm opacity-70">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card p-8 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Our Vision</h3>
            </div>
            <p className="opacity-80 leading-relaxed">
              To create a global community of lifelong learners who are equipped
              with the knowledge, skills, and values to lead and make a positive
              impact on the world.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-[#2563EB] font-medium">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-8 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Our Mission</h3>
            </div>
            <p className="opacity-80 leading-relaxed">
              To empower every student with knowledge, character, and the
              confidence to achieve their full potential through innovative
              teaching and personalized attention.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-[#2563EB] font-medium">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Our Core <span className="gradient-text">Values</span>
          </h2>
          <p className="text-center opacity-70 max-w-2xl mx-auto mb-8">
            These values guide everything we do at Anvaya Vidhya Academy
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="glass-card p-6 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-sm opacity-70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements & Why Choose Us */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-[#F59E0B]" />
              <h3 className="text-2xl font-bold">Our Achievements</h3>
            </div>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 dark:bg-[#0F172A]/20 border border-white/10 hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                  <span className="opacity-80">{achievement}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Handshake className="w-8 h-8 text-[#2563EB]" />
              <h3 className="text-2xl font-bold">Why Choose Us</h3>
            </div>
            <div className="space-y-3">
              {[
                "🎯 Personalized Learning",
                "👨‍🏫 Expert Faculty",
                "📊 Regular Assessments",
                "🏫 Smart Classrooms",
                "📈 Career Guidance",
                "🌐 Digital Learning",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 dark:bg-[#0F172A]/20 border border-white/10 hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] text-xs">
                    ✓
                  </div>
                  <span className="opacity-80">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <div className="glass-card p-8 max-w-3xl mx-auto bg-gradient-to-r from-[#2563EB]/5 to-[#F59E0B]/5">
            <Globe className="w-12 h-12 text-[#2563EB] mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              Join Anvaya Vidhya Academy
            </h3>
            <p className="opacity-70 max-w-xl mx-auto">
              Be a part of our journey to create future leaders who will make a
              difference in the world.
            </p>
            <button className="mt-4 btn-primary px-8 py-3">Enroll Now</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
