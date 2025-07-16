import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const usePreviousMeetings = (familyId: string) => {
return useQuery({
    queryKey: ["previousMeetings", familyId],
    queryFn: async () => {
        const response = await axios.get("/api/meetings",{
            params: {
                familyId,
                sort: "dateDesc", 
            },
        });
        return response.data.data;
    },
    enabled: !!familyId, 
  });
};