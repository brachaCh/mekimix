import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MekimiLoader = () => {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      {/* לוגו */}
      <img
        src="/Mekimilogo-removebg-preview.png"
        alt="לוגו מקימי"
        className="w-40 h-auto mb-6"
      />
      <motion.div
        className="text-blue-800 text-xl font-semibold flex"
        dir="rtl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span>אנחנו טוענים את המידע בשבילך</span>
        <span style={{ display: "inline-block", width: "1.5em" }}>{dots}</span>
      </motion.div>

    </div>
  );
};

export default MekimiLoader;
