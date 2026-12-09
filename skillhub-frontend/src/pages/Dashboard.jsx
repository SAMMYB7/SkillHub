import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiAcademicCap,
  HiUserGroup,
  HiChartBar,
  HiCheckCircle,
  HiUsers,
  HiCog,
  HiTrendingUp,
  HiBookOpen,
  HiLightningBolt,
  HiCode,
  HiSparkles,
  HiShieldCheck,
  HiLightBulb,
  HiCollection,
  HiUserAdd,
} from "react-icons/hi";
import useAuth from "../hooks/useAuth";
import { getAllUsers, testProtected } from "../api/userService";
import Footer from "../components/Footer";

export default function Dashboard() {
  const { user, logout } = useAuth();

  // Derive expected fields with safe fallbacks
  const { username, email, role, bio, createdAt, verified } = useMemo(() => {
    const username =
      user?.username ?? user?.name ?? user?.userName ?? "Unknown";
    const email = user?.email ?? "Unknown";
    const role =
      user?.role ??
      (Array.isArray(user?.roles) ? user.roles[0] : undefined) ??
      "User";
    const bio = user?.bio ?? user?.about ?? null;
    const createdRaw =
      user?.createdAt ??
      user?.created_at ??
      user?.createdOn ??
      user?.createdDate ??
      null;

    let createdAt = "—";
    if (createdRaw) {
      try {
        const d = new Date(createdRaw);
        createdAt = isNaN(d.getTime())
          ? String(createdRaw)
          : d.toLocaleString();
      } catch {
        createdAt = String(createdRaw);
      }
    }

    const verified =
      (user?.verified ?? user?.isVerified ?? user?.emailVerified ?? false) ===
      true;

    return { username, email, role, bio, createdAt, verified };
  }, [user]);

  // Protected endpoint call on mount
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [protectedMsg, setProtectedMsg] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState("");

  const normalizedRole = String(role || "").toUpperCase();
  const isAdmin = normalizedRole.includes("ADMIN");
  const isStudent = normalizedRole.includes("STUDENT");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    let ignore = false;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const res = await testProtected();
        const msg =
          typeof res === "string"
            ? res
            : res?.message || "Protected endpoint OK";
        if (!ignore) setProtectedMsg(msg);
      } catch (e) {
        if (!ignore)
          setError(
            e?.response?.data?.message ||
              e?.message ||
              "Failed to reach protected endpoint",
          );
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, [user]);

  useEffect(() => {
    if (!user || !isAdmin) {
      setAllUsers([]);
      setUsersError("");
      setUsersLoading(false);
      return;
    }

    let ignore = false;

    (async () => {
      setUsersLoading(true);
      setUsersError("");
      try {
        const res = await getAllUsers();
        const users = Array.isArray(res) ? res : [];
        if (!ignore) setAllUsers(users);
      } catch (e) {
        if (!ignore) {
          setUsersError(
            e?.response?.data?.message || e?.message || "Failed to fetch users",
          );
          setAllUsers([]);
        }
      } finally {
        if (!ignore) setUsersLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [isAdmin, user]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  // UI-only role display mapping
  const getDisplayRole = (r) => {
    if (!r) return "User";
    const role = String(r).toUpperCase();
    if (role.includes("ADMIN")) return "Admin";
    if (role.includes("STUDENT")) return "User";
    return String(r).charAt(0).toUpperCase() + String(r).slice(1).toLowerCase();
  };

  // Logged-out hero section
  if (!user) {
    return (
      <>
        <div className="min-h-screen bg-linear-to-br from-zinc-100 via-white to-zinc-200">
          {/* Hero Section */}
          <section className="relative min-h-[88vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.85),transparent_45%)] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 mx-auto max-w-6xl text-center"
            >
              {/* Icon Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-lg bg-zinc-900 mb-8 shadow-2xl shadow-black/30"
              >
                <HiCode className="w-12 h-12 text-white" />
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                Build. Share. Grow.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl sm:text-2xl lg:text-3xl text-zinc-700 mb-6 font-medium max-w-3xl mx-auto"
              >
                Your developer portfolio and community platform
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-base sm:text-lg text-zinc-600 mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                Showcase your projects, connect with developers, and build your
                professional presence. Join a community-driven ecosystem built
                with modern cloud-native architecture.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              >
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-10 py-4 bg-zinc-900 text-white rounded-md font-semibold shadow-xl shadow-black/30 overflow-hidden min-w-[200px]"
                  >
                    <span className="relative z-10">Sign In</span>
                    <motion.div
                      className="absolute inset-0 bg-zinc-700"
                      initial={{ x: "100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </Link>
                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-10 py-4 bg-white text-zinc-900 rounded-md font-semibold shadow-lg border-2 border-zinc-300 hover:border-zinc-500 hover:shadow-xl transition-all min-w-[200px]"
                  >
                    Create Account
                  </motion.button>
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500"
              >
                <div className="flex items-center gap-2">
                  <HiCheckCircle className="w-5 h-5 text-zinc-700" />
                  <span>Free & Open</span>
                </div>
                <div className="flex items-center gap-2">
                  <HiShieldCheck className="w-5 h-5 text-zinc-700" />
                  <span>Secure by Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <HiCode className="w-5 h-5 text-zinc-700" />
                  <span>Developer First</span>
                </div>
              </motion.div>
            </motion.div>
          </section>

          {/* Feature Highlights Section */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/70 backdrop-blur-sm border-y border-zinc-200">
            <div className="mx-auto max-w-7xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-4">
                  What You Can Do
                </h2>
                <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
                  A complete platform for developers to showcase work and
                  connect
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: HiCollection,
                    title: "Showcase Projects",
                    desc: "Create and display your developer projects with rich documentation, code snippets, and live demos",
                    gradient: "from-zinc-900 to-zinc-900",
                    bgGradient: "from-white to-zinc-50",
                  },
                  {
                    icon: HiUserGroup,
                    title: "Build Your Profile",
                    desc: "Craft a personalized developer portfolio with skills, experience, and social proof that stands out",
                    gradient: "from-zinc-900 to-zinc-900",
                    bgGradient: "from-white to-zinc-50",
                  },
                  {
                    icon: HiUsers,
                    title: "Connect & Collaborate",
                    desc: "Follow developers, engage with their work, and build meaningful connections in the community",
                    gradient: "from-zinc-900 to-zinc-900",
                    bgGradient: "from-white to-zinc-50",
                  },
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className={`relative p-8 bg-linear-to-br ${feature.bgGradient} rounded-lg shadow-lg border border-zinc-200 hover:shadow-2xl transition-shadow group`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-md bg-linear-to-br ${feature.gradient} mb-6 shadow-lg group-hover:shadow-xl transition-shadow`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-600 leading-relaxed">
                      {feature.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Why SkillHub Section */}
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-4">
                  Why SkillHub?
                </h2>
                <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
                  Built for developers, by developers
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: HiLightBulb,
                    title: "Developer-Centric",
                    desc: "Every feature is designed with developer workflows in mind—clean, intuitive, and powerful",
                    color: "text-zinc-700",
                    bgColor: "bg-zinc-200",
                  },
                  {
                    icon: HiCog,
                    title: "Cloud-Native Architecture",
                    desc: "Built on modern microservices with Spring Boot, React, and scalable cloud infrastructure",
                    color: "text-zinc-700",
                    bgColor: "bg-zinc-200",
                  },
                  {
                    icon: HiShieldCheck,
                    title: "Secure & Fast",
                    desc: "JWT authentication, API Gateway routing, and optimized performance ensure a secure experience",
                    color: "text-zinc-700",
                    bgColor: "bg-zinc-200",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ delay: idx * 0.15, duration: 0.6 }}
                    className="text-center p-8 bg-white/80 border border-zinc-200 rounded-lg"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-md ${item.bgColor} ${item.color} mb-6 shadow-lg`}
                    >
                      <item.icon className="w-10 h-10" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-zinc-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section (Join Now) */}
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-5xl relative overflow-hidden rounded-lg bg-zinc-900 p-12 sm:p-16 shadow-2xl border border-zinc-800"
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 50,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-20 -right-20 w-40 h-40 border-4 border-white rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -bottom-20 -left-20 w-60 h-60 border-4 border-white rounded-full"
                />
              </div>

              <div className="relative z-10 text-center text-white">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-4xl sm:text-5xl font-bold mb-6"
                >
                  Ready to Start Building?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto"
                >
                  Join developers from around the world building their portfolio
                  and network on SkillHub
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-12 py-5 bg-white text-zinc-900 rounded-md font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
                    >
                      Create Free Account
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </section>
        </div>
        <Footer />
      </>
    );
  }

  // Student Dashboard
  if (isStudent) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-linear-to-br from-zinc-100 via-white to-zinc-200 py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          {/* Welcome card */}
          <motion.div
            variants={itemVariants}
            className="bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-zinc-300 p-6 md:p-8 mb-8"
          >
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 mb-2">
                  Welcome back, {username}! 👋
                </h1>
                <p className="text-zinc-600">Ready to build something great?</p>
              </div>
              {verified && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="flex items-center gap-2 px-4 py-2 bg-linear-to-r from-green-100 to-emerald-100 rounded-full"
                >
                  <HiCheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-700">
                    Verified
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Student action cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              {
                icon: HiCollection,
                title: "My Projects",
                desc: "Continue building from where you left off",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
              {
                icon: HiUserGroup,
                title: "Find Collaborators",
                desc: "Connect with developers and teammates",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
              {
                icon: HiChartBar,
                title: "Profile Insights",
                desc: "Monitor your profile growth and engagement",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
            ].map((card, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`bg-linear-to-br ${card.bgGradient} rounded-lg shadow-md border border-zinc-300 p-6 cursor-pointer transition-shadow hover:shadow-xl`}
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-md bg-linear-to-br ${card.gradient} mb-4 shadow-lg`}
                >
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-zinc-600">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Protected endpoint status */}
          <motion.div
            variants={itemVariants}
            className="bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-zinc-300 p-6"
          >
            <h2 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
              <HiCheckCircle className="w-5 h-5 text-zinc-700" />
              System Status
            </h2>
            {loading && (
              <p className="text-sm text-zinc-600">Checking connection…</p>
            )}
            {!loading && error && (
              <p className="text-sm text-red-600 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                {error}
              </p>
            )}
            {!loading && !error && (
              <p className="text-sm text-zinc-700 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                {protectedMsg}
              </p>
            )}
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Admin Dashboard
  if (isAdmin) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-linear-to-br from-zinc-100 via-white to-zinc-200 py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          {/* Admin header */}
          <motion.div
            variants={itemVariants}
            className="bg-zinc-900 rounded-lg shadow-xl p-6 md:p-8 mb-8 text-white border border-zinc-800"
          >
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Admin Control Panel</h1>
                <p className="text-zinc-300">Welcome, {username}</p>
              </div>
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-xl"
              >
                <HiCog className="w-8 h-8" />
              </motion.div>
            </div>
          </motion.div>

          {/* Admin stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                icon: HiUsers,
                title: "Total Users",
                value: usersLoading ? "Loading..." : String(allUsers.length),
                change: usersError ? "Unavailable" : "Live",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
              {
                icon: HiCog,
                title: "Manage Users",
                value: "Actions",
                change: "View all",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
              {
                icon: HiTrendingUp,
                title: "System Stats",
                value: "99.9%",
                change: "Uptime",
                gradient: "from-zinc-900 to-zinc-900",
                bgGradient: "from-white to-zinc-50",
              },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                className={`bg-linear-to-br ${stat.bgGradient} rounded-lg shadow-lg border border-zinc-300 p-6 cursor-pointer transition-shadow hover:shadow-xl`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 bg-linear-to-br ${stat.gradient} rounded-md shadow-lg`}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs font-medium text-zinc-700 bg-zinc-200 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-zinc-600 mb-1">
                  {stat.title}
                </h3>
                <motion.p
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                  className="text-2xl font-bold text-zinc-900"
                >
                  {stat.value}
                </motion.p>
              </motion.div>
            ))}
          </div>

          {/* All users table */}
          <motion.div
            variants={itemVariants}
            className="bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-zinc-300 p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
                <HiUserGroup className="w-5 h-5 text-zinc-700" />
                All Users
              </h2>
              <span className="text-xs font-medium text-zinc-700 bg-zinc-200 px-2 py-1 rounded-full">
                {usersLoading ? "Syncing" : `${allUsers.length} users`}
              </span>
            </div>

            {usersLoading && (
              <p className="text-sm text-zinc-600">Fetching all users…</p>
            )}

            {!usersLoading && usersError && (
              <p className="text-sm text-red-600">{usersError}</p>
            )}

            {!usersLoading && !usersError && allUsers.length === 0 && (
              <p className="text-sm text-zinc-600">No users found.</p>
            )}

            {!usersLoading && !usersError && allUsers.length > 0 && (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-300 text-left text-zinc-600">
                      <th className="py-2 pr-4 font-medium">Username</th>
                      <th className="py-2 pr-4 font-medium">Email</th>
                      <th className="py-2 pr-4 font-medium">Role</th>
                      <th className="py-2 pr-4 font-medium">Verified</th>
                      <th className="py-2 font-medium">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((u) => (
                      <tr
                        key={u.id || `${u.email}-${u.username}`}
                        className="border-b border-zinc-200/80 text-zinc-800"
                      >
                        <td className="py-3 pr-4 font-medium text-zinc-900">
                          {u.username || "-"}
                        </td>
                        <td className="py-3 pr-4">{u.email || "-"}</td>
                        <td className="py-3 pr-4">{getDisplayRole(u.role)}</td>
                        <td className="py-3 pr-4">
                          {u.isVerified || u.verified ? "Yes" : "No"}
                        </td>
                        <td className="py-3">
                          {u.createdAt
                            ? new Date(u.createdAt).toLocaleDateString()
                            : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>

          {/* Protected endpoint status */}
          <motion.div
            variants={itemVariants}
            className="bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-zinc-300 p-6"
          >
            <h2 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
              <HiCheckCircle className="w-5 h-5 text-zinc-700" />
              System Status
            </h2>
            {loading && (
              <p className="text-sm text-zinc-600">Checking connection…</p>
            )}
            {!loading && error && (
              <p className="text-sm text-red-600 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                {error}
              </p>
            )}
            {!loading && !error && (
              <p className="text-sm text-zinc-700 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                {protectedMsg}
              </p>
            )}
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Default fallback for other roles
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-linear-to-br from-zinc-100 via-white to-zinc-200 py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          variants={itemVariants}
          className="bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-zinc-300 p-8"
        >
          <h1 className="text-3xl font-bold text-zinc-900 mb-4">
            Welcome, {username}!
          </h1>
          <p className="text-zinc-600 mb-6">Role: {getDisplayRole(role)}</p>

          {loading && <p className="text-sm text-zinc-600">Loading…</p>}
          {!loading && error && <p className="text-sm text-red-600">{error}</p>}
          {!loading && !error && (
            <p className="text-sm text-zinc-700">{protectedMsg}</p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
