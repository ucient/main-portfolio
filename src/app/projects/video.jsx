'use client'
import { motion } from "framer-motion";

const Prev2 = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute scale-200 -rotate-90 top-0 left-0 w-full h-full "
        src="./assets/video.mp4" // ✅ Place this file in the public folder
      ></video>

      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Animated Text */}
      <div className="relative z-10 flex h-full w-full items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-4 tracking-wide">
            Welcome to the Future
          </h1>
          <p className="text-gray-200 text-lg md:text-2xl">
            Immersive visuals. Seamless experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Prev2;