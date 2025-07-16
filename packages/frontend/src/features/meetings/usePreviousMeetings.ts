import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
});

export const usePreviousMeetings = (familyId: string) => {
    return useQuery({
        queryKey: ["previousMeetings", familyId],
        queryFn: async () => {
            const response = await api.get("/meetings", {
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