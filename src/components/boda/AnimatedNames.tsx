import { motion } from "framer-motion";

export default function AnimatedNames() {
  return (
    <div className="flex flex-row items-center gap-x-3">

      <motion.span
        initial={{ x: -80 }}
        animate={{ x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="titulo font-bold text-5xl md:text-[180px] text-duaty-blue   will-change-transform"
        style={{ transform: "translateZ(0)" }}
      >
        Ostin
      </motion.span>

      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
        className="titulo text-duaty-blue text-3xl md:text-7xl my-4"
        style={{ transform: "translateZ(0)" }}
      >
        &
      </motion.span>

      <motion.span
        initial={{ x: 80 }}
        animate={{ x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="titulo font-bold text-5xl md:text-[180px] text-duaty-blue  will-change-transform"
        style={{ transform: "translateZ(0)" }}
      >
        Nayeli
      </motion.span>

    </div>
  );
}