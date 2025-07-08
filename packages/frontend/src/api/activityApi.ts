import axios from "axios";

export interface ActivityItem {
  id: string;
  name: string;
}

export const fetchActivity = async (): Promise<ActivityItem[]> => {
  try {
    const response = await axios.get<ActivityItem[]>("/api/activity");
    return response.data;
  } catch (error) {
    console.error("שגיאה ב־fetchActivity:", error);
    throw error; 
  }
};

