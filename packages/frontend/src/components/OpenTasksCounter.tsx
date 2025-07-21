import { useEffect, useState } from "react";

type Task = {
  id: string;
  meeting_id: string;
  family_id: string;
  description: string;
  status: string;
  comments: string;
  original_meeting_id: string;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  name: string;
};

export default function OpenTasksCounter() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllTasks = async () => {
      try {
        const response = await fetch("/api/tasks/getAllTasks");
        if (!response.ok) throw new Error("שגיאה בטעינת המשימות");
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        console.error("❌ שגיאה:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllTasks();
  }, []);

  const openTasksCount = tasks.filter((task) => task.status === "בתהליך").length;

  if (loading) {
    return <div className="text-lg text-gray-600">טוען נתונים...</div>;
  }

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-lg font-semibold text-text-main mt-1">משימות פתוחות</h2>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-extrabold text-primary-dark">{openTasksCount}</span>
        <span className="text-sm text-gray-650">סה״כ משימות פתוחות</span>
      </div>
    </div>
  );
}
