import { motion } from "framer-motion";

interface Props {
  date: string; // formato ISO: 2026-10-02T21:00:00
}

export default function WeddingCalendar({ date }: Props) {
  const weddingDate = new Date(date);

  const day = weddingDate.getDate();
  const month = weddingDate.toLocaleString("es-MX", {
    month: "long",
  }).toUpperCase();
  const year = weddingDate.getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="flex flex-col w-45 items-center justify-center
                 border-2 border-gold-700/70
                 rounded-lg
                 p-5
                 bg-ivory/80 backdrop-blur-sm
                 shadow-dusty-blue-900/80
                 shadow-[10px_10px_1px_rgba(0,0,0,0.8)]"
    >
      <span className="text-gold-700 tracking-[0.3em] text-sm mb-2">
        {month}
      </span>

      <span className="text-6xl md:text-7xl font-light text-dusty-blue-900 leading-none">
        {day.toString().padStart(2, "0")}
      </span>

      <span className="text-gold-700 tracking-[0.3em] text-sm mt-2">
        {year}
      </span>
    </motion.div>
  );
}