import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const slogans = [
  "...בונים ביחד גשר לעתיד טוב יותר",
  "...כל רגע כאן הוא זריעת תקווה חדשה",
  "...הדרך לשינוי מתחילה בצעד קטן",
  "...פותחים דלת להזדמנויות חדשות",
  "...שותפים למסע של צמיחה והעצמה",
  "...כאן יוצרים עתיד עם משמעות",
  "...טוענים אהבה, תקווה ונתינה",
  "...מכינים את הקרקע לצמיחה משותפת",
];

const GrowingSeedling = () => {
  const [index, setIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      // מפעיל loading רגע לפני המעבר
      setIsLoading(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slogans.length);
        setIsLoading(false);
      }, 400); // משך זמן ה־fade-out
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white relative overflow-hidden">
      {/* לוגו */}
      <img
        src="/Mekimilogo-removebg-preview.png"
        alt="לוגו מקימי"
        className="w-32 h-auto mb-6 z-10"
      />

      {/* טקסט מתחלף עם fade */}
      <div className="text-blue-800 text-xl text-center z-10 font-semibold mt-6 h-10 min-h-[2.5rem]">
        <AnimatePresence mode="wait">
          {!isLoading && (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              {slogans[index]}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GrowingSeedling;
