import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const usePreviousMeetings = (familyId: string, dateFilter?: string) => {
  return useQuery({
    queryKey: ["previousMeetings", familyId, dateFilter],
    queryFn: async () => {
      const response = await axios.get("/api/meetings", {
        params: {
          familyId,
          sort: "dateDesc",
          ...(dateFilter && { date: dateFilter }),
        },
      });
      return response.data.data;
    },
    enabled: !!familyId,
  });
};
