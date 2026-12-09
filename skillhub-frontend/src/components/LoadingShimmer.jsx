import { motion } from "framer-motion";

export default function LoadingShimmer() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-linear-to-br from-zinc-100 via-white to-zinc-200 flex items-center justify-center z-50"
    >
      <div className="text-center">
        {/* SkillHub Logo with Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold text-zinc-900 mb-2">SkillHub</h1>
          <p className="text-zinc-600 text-sm">Loading your experience...</p>
        </motion.div>

        {/* Shimmer Animation */}
        <div className="relative w-64 h-2 bg-zinc-300 rounded-full overflow-hidden mx-auto">
          <motion.div
            className="absolute inset-0 bg-linear-to-r from-transparent via-zinc-900 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Pulsing Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-zinc-800 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Rotating Ring */}
        <motion.div
          className="mt-8 mx-auto w-16 h-16 border-4 border-zinc-300 border-t-zinc-900 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
