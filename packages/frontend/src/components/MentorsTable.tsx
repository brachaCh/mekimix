import { useGetMentorsQuery } from '../api/adminApi';

export const MentorsTable = () => {
  const { data: mentors = [], isLoading, error } = useGetMentorsQuery();

  if (isLoading) return <p>טוען נתונים...</p>;
  if (error) return <p>שגיאה בטעינת המידע</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr className="bg-gray-100 text-left text-sm font-medium text-gray-600">
            <th className="px-4 py-2">שם מנטור</th>
            <th className="px-4 py-2">מס' משפחות</th>
            <th className="px-4 py-2">סטטוס</th>
          </tr>
        </thead>
        <tbody>
          {mentors.map((mentor) => (
            <tr key={mentor.id} className="border-t">
              <td className="px-4 py-2">{mentor.name}</td>
              <td className="px-4 py-2">{mentor.familyCount}</td>
              <td className="px-4 py-2">
                {mentor.active ? (
                  <span className="text-green-600 font-semibold">פעיל</span>
                ) : (
                  <span className="text-red-500 font-semibold">לא פעיל</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
