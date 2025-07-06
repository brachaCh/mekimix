import { useQuery } from "@tanstack/react-query";
import { fetchActivity, ActivityItem } from "../../api/activityApi";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import GrowingSeedling from "../../components/MekimiLoader";

export default function ActivityView() {
  const { data, isLoading } = useQuery<ActivityItem[]>({
    queryKey: ["activity"],
    queryFn: fetchActivity,
    refetchInterval: 5000, // ריענון כל 5 שניות
  });

  const [showSuccess, setShowSuccess] = useState(false);
  const [doneLoading, setDoneLoading] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      // כשהנתונים סיימו להיטען, מציגים ✔️ לשנייה אחת
      setShowSuccess(true);
      const timer = setTimeout(() => {
        setDoneLoading(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (isLoading) {
    return <GrowingSeedling />;
  }

  if (showSuccess && !doneLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <motion.div
          className="w-20 h-20 rounded-full border-4 border-green-500 flex items-center justify-center text-green-500 text-4xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          ✔
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {data?.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </motion.div>
  );
}
