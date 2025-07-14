import axios from 'axios';
import { log } from 'console';
import React, { useEffect, useState } from 'react';
const TASK_ID = '6cdd8454-e815-46a1-b1cf-f1cf2926f8d5';
const MEETING_ID = '0925b0ff-c3de-455b-b5ab-02f1a655e58d';
const FAMILY_ID = '456e4567-e89b-12d3-a456-426614174000';
type UiTask = {
  id: string;
  name: string;
  details: string;
  completed: boolean;
};

const TaskTable = () => {
  const [taskName, setTaskName] = useState('');
  const [taskDetails, setTaskDetails] = useState('');
  const [tasks, setTasks] = useState<UiTask[]>([]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [editName, setEditName] = useState('');
  const [editDetails, setEditDetails] = useState('');

  const tasksCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get('http://localhost:3001/api/tasks/getTasks?meetingId=' + MEETING_ID);

      const mapped = data.map((item: any) => ({
        id: item.id,
        name: item.description,
        details: item.comments,
        completed: item.status === 'הושלם',
      }));

      setTasks(mapped);
    } catch (error) {
      console.error('❌ שגיאה ב־fetchTasks:', error);
    }
  };

  const handleAddTask = async () => {
    if (!taskName) return;
console.log(FAMILY_ID);

    try {
      await axios.post('http://localhost:3001/api/tasks/createTask', {
        meeting_id: MEETING_ID,
  family_id: FAMILY_ID, // ✅ נכון!
  description: taskName,
  status: 'הושלם',
  comments: taskDetails,
  originalMeetingId: null,
  completedAt: null,
      });

      setTaskName('');
      setTaskDetails('');
      fetchTasks();
    } catch (error) {
      console.error('❌ שגיאה בהוספת משימה:', error);
    }
  };

  const handleCompleteTask = async (index: number) => {
  const task = tasks[index];
  const newStatus = task.completed ? 'בתהליך' : 'הושלם';

  try {
    await axios.put(`http://localhost:3001/api/tasks/updateTask/${TASK_ID}`, {
      meeting_id: MEETING_ID,
      familyId: FAMILY_ID,
      description: "1בדיקת יצירת משימה",
      status: newStatus,
      comments: "1אין כרגע הערות",
  originalMeetingId: null,
  completedAt: null
});

    fetchTasks();
  } catch (error) {
    console.error('❌ שגיאה בעדכון משימה:', error);
  }
};

  const handleDeleteTask = async (index: number) => {
    const task = tasks[index];

    try {
      await axios.delete(`http://localhost:3001/api/tasks/${TASK_ID}`);
      fetchTasks();
    } catch (error) {
      console.error('❌ שגיאה במחיקת משימה:', error);
    }
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditName(tasks[index].name);
    setEditDetails(tasks[index].details);
  };

  const cancelEditing = () => {
    setEditingIndex(null);
    setEditName('');
    setEditDetails('');
  };

  const saveEditing = async (index: number) => {
    const task = tasks[index];

    try {
      await axios.put(`http://localhost:3001/api/tasks/updateTask/${task.id}`, {
        meeting_id: MEETING_ID,
        familyId: MEETING_ID,
        description: editName,
        status: task.completed ? 'הושלם' : 'pending',
        comments: editDetails,
        originalMeetingId: null,
        completedAt: null,
      });

      setEditingIndex(null);
      setEditName('');
      setEditDetails('');
      fetchTasks();
    } catch (error) {
      console.error('❌ שגיאה בעדכון משימה:', error);
    }
  };

  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-start py-8 px-4">
      <div className="text-primary text-3xl font-semibold mb-4">ניהול משימות</div>
      <div className="text-gray-600 text-lg mb-6">
        פעולות: <span className="text-danger">{tasksCount}</span> | הושלמו:{' '}
        <span className="text-success">{completedCount}</span>
      </div>

      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-card mb-6">
        <div className="mb-4">
          <label htmlFor="task-name" className="block text-text-main font-medium">
            כותרת המשימה
          </label>
          <input
            type="text"
            id="task-name"
            className="w-full p-3 mt-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:outline-none"
            placeholder="הכנס כותרת"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="task-details" className="block text-text-main font-medium">
            הערות (אופציונלי)
          </label>
          <textarea
            id="task-details"
            className="w-full p-3 mt-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:outline-none"
            placeholder="הכנס הערות"
            value={taskDetails}
            onChange={(e) => setTaskDetails(e.target.value)}
          ></textarea>
        </div>

        <div className="flex justify-between items-center">
          <button
            className="bg-primary text-white py-2 px-6 rounded-full shadow-button hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary"
            onClick={handleAddTask}
          >
            הוסף משימה
          </button>
          <button className="bg-accent text-white py-2 px-6 rounded-full shadow-button hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-accent">
            חזור לעמוד ראשי
          </button>
        </div>
      </div>

      <div className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-left">
            <thead>
              <tr>
                <th className="py-2 px-4 bg-primary text-white">סטטוס</th>
                <th className="py-2 px-4 bg-primary text-white">הערה</th>
                <th className="py-2 px-4 bg-primary text-white">כותרת</th>
                <th className="py-2 px-4 bg-primary text-white">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => (
                <tr key={task.id}>
                  <td className="py-3 px-4 border-t border-border">
                    <button
                      className={`py-1 px-4 rounded-full text-white ${
                        task.completed ? 'bg-success' : 'bg-danger'
                      }`}
                      onClick={() => handleCompleteTask(index)}
                    >
                      {task.completed ? 'הושלמה' : 'פעילה'}
                    </button>
                  </td>

                  <td className="py-3 px-4 border-t border-border">
                    {editingIndex === index ? (
                      <input
                        type="text"
                        className="w-full p-1 border rounded"
                        value={editDetails}
                        onChange={(e) => setEditDetails(e.target.value)}
                      />
                    ) : (
                      task.details
                    )}
                  </td>

                  <td className="py-3 px-4 border-t border-border">
                    {editingIndex === index ? (
                      <input
                        type="text"
                        className="w-full p-1 border rounded"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    ) : (
                      task.name
                    )}
                  </td>

                  <td className="py-3 px-4 border-t border-border space-x-2">
                    {editingIndex === index ? (
                      <>
                        <button
                          className="bg-success text-white py-1 px-4 rounded-full"
                          onClick={() => saveEditing(index)}
                        >
                          שמור
                        </button>
                        <button
                          className="bg-gray-400 text-white py-1 px-4 rounded-full"
                          onClick={cancelEditing}
                        >
                          ביטול
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="bg-primary text-white py-1 px-4 rounded-full"
                          onClick={() => startEditing(index)}
                        >
                          ערוך
                        </button>
                        <button
                          className="bg-danger text-white py-1 px-4 rounded-full"
                          onClick={() => handleDeleteTask(index)}
                        >
                          מחק
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TaskTable;
