// src/pages/Admission.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  MessageCircle,
  Send,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Sparkles,
  GraduationCap,
  Users,
  Award,
  Clock,
} from "lucide-react";

const Admission = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    grade: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);

    // Prepare message for WhatsApp
    const whatsappMessage =
      `📝 *New Admission Enquiry*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📧 *Email:* ${form.email}\n` +
      `📱 *Phone:* ${form.phone}\n` +
      `📚 *Grade:* ${form.grade}\n` +
      `📖 *Subject:* ${form.subject || "Not Specified"}\n` +
      `💬 *Message:* ${form.message || "No message"}\n\n` +
      `📍 *From:* Anvaya Vidhya Academy Website`;

    // ✅ Updated WhatsApp Number
    const whatsappNumber = "916206561048"; // Format: countrycode + number without +
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Email
    const emailSubject = `Admission Enquiry - ${form.name}`;
    const emailBody = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nGrade: ${form.grade}\nSubject: ${form.subject || "Not Specified"}\nMessage: ${form.message || "No message"}`;
    const emailUrl = `mailto:info@anvaya.edu?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Send to WhatsApp
    window.open(whatsappUrl, "_blank");

    // Send to Email
    window.open(emailUrl, "_blank");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      grade: "",
      subject: "",
      message: "",
    });
    setStep(1);
    setSubmitted(false);
  };

  // Quick stats
  const stats = [
    {
      icon: <Users className="w-4 h-4" />,
      label: "1000+ Students",
      color: "text-blue-500",
    },
    {
      icon: <Award className="w-4 h-4" />,
      label: "98% Success Rate",
      color: "text-amber-500",
    },
    {
      icon: <Clock className="w-4 h-4" />,
      label: "10+ Years",
      color: "text-green-500",
    },
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-full text-sm font-semibold mb-4">
            🎓 Join Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold">
            Admission <span className="gradient-text">Open</span>
          </h1>
          <p className="text-lg opacity-70 max-w-2xl mx-auto mt-4">
            Secure your child's future with quality education at Anvaya Vidhya
            Academy
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <span className={stat.color}>{stat.icon}</span>
                <span className="opacity-70">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Main Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 md:p-10 relative overflow-hidden"
        >
          {/* Gradient Border Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2563EB] via-[#F59E0B] to-[#2563EB] rounded-2xl blur opacity-20 animate-pulse" />

          <div className="relative">
            {/* Progress Bar */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex-1 flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      step >= s
                        ? "w-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] shadow-lg shadow-[#2563EB]/30"
                        : "w-full bg-white/10"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium ml-4 opacity-60">
                Step {step}/3
              </span>
            </div>

            {/* Step Indicators */}
            <div className="flex justify-between mb-8">
              {[
                { icon: <User className="w-4 h-4" />, label: "Personal" },
                { icon: <Phone className="w-4 h-4" />, label: "Contact" },
                { icon: <CheckCircle className="w-4 h-4" />, label: "Confirm" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
                    step >= index + 1 ? "text-[#2563EB]" : "opacity-40"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      step >= index + 1
                        ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30"
                        : "bg-white/10 text-white/40"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span className="hidden md:block">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Form Steps */}
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                        Personal Details
                      </h2>
                      <p className="text-sm opacity-60">
                        Tell us about yourself
                      </p>

                      <div className="space-y-4 mt-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <input
                              name="name"
                              placeholder="Enter your full name"
                              value={form.name}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <input
                              name="email"
                              type="email"
                              placeholder="Enter your email"
                              value={form.email}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={nextStep}
                        disabled={!form.name || !form.email}
                        className="btn-primary w-full mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next Step <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Phone className="w-5 h-5 text-[#2563EB]" />
                        Contact & Grade
                      </h2>
                      <p className="text-sm opacity-60">
                        How can we reach you?
                      </p>

                      <div className="space-y-4 mt-4">
                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <input
                              name="phone"
                              type="tel"
                              placeholder="Enter your phone number"
                              value={form.phone}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Grade / Class *
                          </label>
                          <div className="relative">
                            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                            <select
                              name="grade"
                              value={form.grade}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300 appearance-none"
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
                              <option value="11 Science">
                                Class 11 Science
                              </option>
                              <option value="11 Commerce">
                                Class 11 Commerce
                              </option>
                              <option value="11 Arts">Class 11 Arts</option>
                              <option value="12 Science">
                                Class 12 Science
                              </option>
                              <option value="12 Commerce">
                                Class 12 Commerce
                              </option>
                              <option value="12 Arts">Class 12 Arts</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium opacity-70 block mb-1">
                            Subject (Optional)
                          </label>
                          <input
                            name="subject"
                            placeholder="Enter subject preference"
                            value={form.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4 mt-6">
                        <button
                          onClick={prevStep}
                          className="btn-accent flex items-center gap-2 px-6"
                        >
                          <ArrowLeft className="w-4 h-4" /> Back
                        </button>
                        <button
                          onClick={nextStep}
                          disabled={!form.phone || !form.grade}
                          className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next Step <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                        Confirm Details
                      </h2>
                      <p className="text-sm opacity-60">
                        Please verify your information
                      </p>

                      <div className="glass-card p-6 space-y-3 mt-4">
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span className="opacity-60">Full Name</span>
                          <span className="font-medium">
                            {form.name || "—"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span className="opacity-60">Email</span>
                          <span className="font-medium">
                            {form.email || "—"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span className="opacity-60">Phone</span>
                          <span className="font-medium">
                            {form.phone || "—"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                          <span className="opacity-60">Grade</span>
                          <span className="font-medium">
                            {form.grade || "—"}
                          </span>
                        </div>
                        {form.subject && (
                          <div className="flex items-center justify-between py-2">
                            <span className="opacity-60">Subject</span>
                            <span className="font-medium">{form.subject}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="text-sm font-medium opacity-70 block mb-1">
                          Additional Message (Optional)
                        </label>
                        <textarea
                          name="message"
                          placeholder="Any special requests or questions..."
                          value={form.message}
                          onChange={handleChange}
                          rows="3"
                          className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/5 dark:bg-[#0F172A]/30 focus:outline-none focus:border-[#2563EB] transition-all duration-300 resize-none"
                        />
                      </div>

                      <div className="flex gap-4 mt-6">
                        <button
                          onClick={prevStep}
                          className="btn-accent flex items-center gap-2 px-6"
                        >
                          <ArrowLeft className="w-4 h-4" /> Back
                        </button>
                        <button
                          onClick={handleSubmit}
                          disabled={loading}
                          className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? (
                            <>
                              <span className="animate-spin">⏳</span>
                              Submitting...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit Application
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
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
                  <h2 className="text-3xl font-bold gradient-text">
                    Application Submitted! 🎉
                  </h2>
                  <p className="text-lg opacity-70 mt-3 max-w-md mx-auto">
                    Thank you for your interest in Anvaya Vidhya Academy!
                  </p>
                  <p className="text-sm opacity-50 mt-2">
                    We've sent your details via WhatsApp and Email. Our team
                    will contact you shortly.
                  </p>

                  <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <button onClick={resetForm} className="btn-primary px-8">
                      Submit Another
                    </button>
                    <button
                      onClick={() => (window.location.href = "/")}
                      className="btn-accent px-8"
                    >
                      Back to Home
                    </button>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                    <p className="text-sm opacity-70">
                      <MessageCircle className="w-4 h-4 inline mr-2" />
                      Check your WhatsApp for confirmation message
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center text-sm opacity-60"
        >
          <p>
            📞 For immediate assistance:{" "}
            <span className="font-medium">+91 6206561048</span>
          </p>
          <p>
            📧 Email: <span className="font-medium">info@anvaya.edu</span>
          </p>
          <p className="mt-2">⏰ Mon-Sat: 8:00 AM - 6:00 PM</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Admission;
