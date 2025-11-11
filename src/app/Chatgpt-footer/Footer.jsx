'use client';
import { motion } from 'framer-motion';

export default function Footer() {
  // Define animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const icon = {
    hidden: { scale: 0.8, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: "backOut" } }
  };

  return (
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-black text-white  py-20 px-8 flex flex-col items-center justify-center relative overflow-hidden"
    >
      <motion.h2 variants={item} className="text-3xl font-bold mb-4">
        Let’s Connect 👋
      </motion.h2>

      <motion.p variants={item} className="text-gray-400 mb-8 text-center">
        parthmakwana.dev@gmail.com
      </motion.p>

      <motion.div variants={container} className="flex gap-6">
        {[
          { name: "GitHub", link: "https://github.com/yourusername" },
          { name: "LinkedIn", link: "https://linkedin.com/in/yourusername" },
          { name: "Email", link: "mailto:parthmakwana.dev@gmail.com" },
        ].map((itemData, i) => (
          <motion.a
            key={i}
            variants={icon}
            href={itemData.link}
            target="_blank"
            className="hover:text-gray-300 transition text-lg"
          >
            {itemData.name}
          </motion.a>
        ))}
      </motion.div>

      {/* Decorative fade gradient */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
    </motion.footer>
  );
}