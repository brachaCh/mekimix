import axios from "axios";

export interface ActivityItem {
  id: string;
  name: string;
}

export const fetchActivity = async (): Promise<ActivityItem[]> => {
  const response = await axios.get("/api/activity");
  return response.data;
};
