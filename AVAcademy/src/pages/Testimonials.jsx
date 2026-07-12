// src/pages/Testimonials.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  User,
  MessageCircle,
  Heart,
  Award,
  Users,
  Calendar,
  ThumbsUp,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Kumar",
    role: "Student",
    class: "Class 12 Science",
    text: "Anvaya Academy helped me achieve my dreams! The teachers are incredibly supportive and the teaching methodology is top-notch. I scored 95% in my board exams.",
    rating: 5,
    date: "March 2026",
    avatar: "R",
    color: "from-blue-500 to-blue-700",
    achievement: "Board Topper",
    likes: 45,
    featured: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Parent",
    class: "Parent of Class 10 Student",
    text: "The teachers are amazing and very supportive. My daughter's confidence has improved tremendously. The weekly tests and progress reports keep us informed.",
    rating: 5,
    date: "February 2026",
    avatar: "P",
    color: "from-purple-500 to-purple-700",
    achievement: "Best Parent Review",
    likes: 32,
    featured: false,
  },
  {
    id: 3,
    name: "Amit Singh",
    role: "Parent",
    class: "Parent of Class 8 Student",
    text: "Best decision I made for my child's education. The smart classes and individual attention have made a huge difference in his academic performance.",
    rating: 5,
    date: "January 2026",
    avatar: "A",
    color: "from-green-500 to-green-700",
    achievement: "5-Star Review",
    likes: 28,
    featured: false,
  },
  {
    id: 4,
    name: "Neha Patel",
    role: "Student",
    class: "Class 11 Commerce",
    text: "The faculty is excellent and the study materials are very comprehensive. I love the doubt sessions and the personalized attention I receive.",
    rating: 5,
    date: "December 2025",
    avatar: "N",
    color: "from-amber-500 to-amber-700",
    achievement: "Top Performer",
    likes: 38,
    featured: false,
  },
  {
    id: 5,
    name: "Suresh Reddy",
    role: "Parent",
    class: "Parent of Class 9 Student",
    text: "My son has shown remarkable improvement since joining Anvaya. The teachers are dedicated and the learning environment is very positive.",
    rating: 5,
    date: "November 2025",
    avatar: "S",
    color: "from-rose-500 to-rose-700",
    achievement: "Top Review",
    likes: 22,
    featured: false,
  },
  {
    id: 6,
    name: "Kavya Nair",
    role: "Student",
    class: "Class 12 Arts",
    text: "Anvaya has given me the confidence to pursue my dreams. The career guidance and mentorship are exceptional. I highly recommend this academy!",
    rating: 5,
    date: "October 2025",
    avatar: "K",
    color: "from-teal-500 to-teal-700",
    achievement: "Star Student",
    likes: 41,
    featured: false,
  },
];

const Testimonials = () => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filters = [
    { label: "All", value: "all" },
    { label: "Students", value: "Student" },
    { label: "Parents", value: "Parent" },
    { label: "Featured", value: "featured" },
  ];

  const filteredTestimonials =
    selectedFilter === "all"
      ? testimonials
      : selectedFilter === "featured"
        ? testimonials.filter((t) => t.featured)
        : testimonials.filter((t) => t.role === selectedFilter);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length,
    );
  };

  useEffect(() => {
    let interval;
    if (isAutoPlaying && filteredTestimonials.length > 0) {
      interval = setInterval(nextSlide, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, filteredTestimonials.length]);

  const renderStars = (rating) => {
    return Array(rating)
      .fill(0)
      .map((_, i) => (
        <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
      ));
  };

  return (
    <div className="relative">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="inline-block px-4 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-full text-sm font-semibold mb-4">
          ⭐ Real Stories
        </span>
        <h1 className="text-4xl md:text-6xl font-bold">
          Student <span className="gradient-text">Reviews</span>
        </h1>
        <p className="text-lg opacity-70 max-w-2xl mx-auto mt-4">
          Hear what our students and parents say about their experience at
          Anvaya Vidhya Academy
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-[#2563EB]">500+</div>
          <div className="text-sm opacity-60">Happy Students</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-[#F59E0B]">4.9</div>
          <div className="text-sm opacity-60">Average Rating</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-[#22C55E]">200+</div>
          <div className="text-sm opacity-60">Reviews</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-[#8B5CF6]">98%</div>
          <div className="text-sm opacity-60">Satisfaction Rate</div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setSelectedFilter(filter.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedFilter === filter.value
                ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30"
                : "glass-card hover:bg-[#2563EB]/10"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </motion.div>

      {/* Testimonials Carousel */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {filteredTestimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                <div className="glass-card p-8 max-w-4xl mx-auto relative overflow-hidden">
                  {/* Background Gradient */}
                  <div
                    className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${testimonial.color} opacity-5 rounded-full blur-2xl`}
                  />
                  <div
                    className={`absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-tr ${testimonial.color} opacity-5 rounded-full blur-2xl`}
                  />

                  {/* Quote Icon */}
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-[#2563EB]/20" />

                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-2xl text-white font-bold shadow-lg flex-shrink-0`}
                    >
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{testimonial.name}</h3>
                      <p className="text-sm text-[#2563EB] font-medium">
                        {testimonial.role}
                      </p>
                      <p className="text-xs opacity-60">{testimonial.class}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {renderStars(testimonial.rating)}
                        <span className="text-xs opacity-60 ml-1">
                          ({testimonial.rating}.0)
                        </span>
                      </div>
                    </div>
                    {testimonial.featured && (
                      <div className="bg-[#F59E0B] text-white text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                        <Award className="w-3 h-3" /> Featured
                      </div>
                    )}
                  </div>

                  {/* Text */}
                  <p className="text-lg leading-relaxed opacity-80 italic mb-4">
                    "{testimonial.text}"
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm opacity-60">
                        <Calendar className="w-4 h-4" />
                        <span>{testimonial.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm opacity-60">
                        <ThumbsUp className="w-4 h-4" />
                        <span>{testimonial.likes}</span>
                      </div>
                    </div>
                    {testimonial.achievement && (
                      <div className="bg-[#2563EB]/10 text-[#2563EB] text-xs px-3 py-1 rounded-full font-medium">
                        🏆 {testimonial.achievement}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {filteredTestimonials.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#2563EB]/20 transition-colors duration-300 -ml-4 hover:shadow-xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#2563EB]/20 transition-colors duration-300 -mr-4 hover:shadow-xl"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </motion.div>

      {/* Dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-2 mt-6"
      >
        {filteredTestimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-8 bg-[#2563EB]"
                : "w-2 bg-[#2563EB]/30 hover:bg-[#2563EB]/50"
            }`}
          />
        ))}
      </motion.div>

      {/* Auto Play Toggle */}
      {filteredTestimonials.length > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-4"
        >
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm opacity-60 hover:opacity-100 transition-colors"
          >
            {isAutoPlaying ? "⏸ Pause Auto-Play" : "▶️ Auto-Play"}
          </button>
        </motion.div>
      )}

      {/* Trusted By Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.7 }}
        className="mt-12 text-center"
      >
        <div className="glass-card p-6 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-sm opacity-60">
            <Heart className="w-4 h-4 text-[#2563EB]" />
            <span>Trusted by students and parents since 2015</span>
          </div>
          <div className="flex justify-center gap-6 mt-3">
            <div className="flex items-center gap-1 text-xs opacity-60">
              <Users className="w-4 h-4" />
              <span>1000+ Students</span>
            </div>
            <div className="flex items-center gap-1 text-xs opacity-60">
              <MessageCircle className="w-4 h-4" />
              <span>200+ Reviews</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Testimonials;
