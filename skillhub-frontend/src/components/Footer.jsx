import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiMail, HiPhone, HiLocationMarker, HiHeart } from "react-icons/hi";
import { useState, useEffect } from "react";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const threshold = 200; // Show footer after scrolling 200px
      setIsVisible(scrolled > threshold);
    };

    window.addEventListener("scroll", handleScroll);
    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={footerVariants}
      className="relative mt-16 bg-zinc-100 text-zinc-900 border-t border-zinc-300"
    >
      <div className="absolute inset-0 bg-linear-to-b from-zinc-100 via-zinc-100 to-zinc-200 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-zinc-900">SkillHub</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Empowering learners worldwide with cutting-edge courses and
              personalized learning experiences. Join thousands of students on
              their journey to success.
            </p>
            <div className="flex items-center gap-2 text-zinc-600 text-sm">
              <HiHeart className="text-zinc-700" />
              <span>Built with passion for education</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-semibold text-zinc-900">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/login", label: "Login" },
                { to: "/register", label: "Sign Up" },
                { to: "/profile", label: "Profile" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-zinc-900 transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-semibold text-zinc-900">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-zinc-600 text-sm group">
                <HiMail className="text-zinc-800 text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <a
                  href="mailto:support@skillhub.com"
                  className="hover:text-zinc-950 transition-colors duration-300"
                >
                  2300040118cseh@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-zinc-600 text-sm group">
                <HiPhone className="text-zinc-800 text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-zinc-950 transition-colors duration-300"
                >
                  +91 7414919083
                </a>
              </li>
              <li className="flex items-start gap-3 text-zinc-600 text-sm group">
                <HiLocationMarker className="text-zinc-800 text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <span>Vijayawada, India</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="pt-8 border-t border-zinc-300 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} SkillHub. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-zinc-600 hover:text-zinc-950 text-sm transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-zinc-600 hover:text-zinc-950 text-sm transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="h-1 bg-linear-to-r from-zinc-300 via-zinc-500 to-zinc-300" />
    </motion.footer>
  );
}
