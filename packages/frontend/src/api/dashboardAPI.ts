 import axios from "axios";
const dashboardAPI = {
  fetchMentorDashboardData: async (): Promise<any> => {
    try {
      const response = await axios.get("/api/dashboard/mentor");
      return response.data;
    } catch (error) {
      console.error("Error fetching mentor dashboard data:", error);
    }
  }
};

 export default dashboardAPI;