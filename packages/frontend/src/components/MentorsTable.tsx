// import { useState } from "react";
// import { useGetMentorsQuery, useUpdateMentorStatusMutation } from "../api/adminApi";
// import { Link } from "react-router-dom";

// export const MentorsTable = () => {
//   const { data: mentors = [], isLoading, error } = useGetMentorsQuery();
//   const [selectedMentorFamilies, setSelectedMentorFamilies] = useState<{ id: string; name: string }[] | null>(null);
//   const [localStatus, setLocalStatus] = useState<{ [id: string]: boolean }>(() =>
//   Object.fromEntries(mentors.map((m) => [m.id, m.active]))
// );
//   const [updateMentorStatus] = useUpdateMentorStatusMutation();


//   const handleStatusChange = async (mentorId: string, newValue: string) => {
//     const newStatus = newValue === "true";
//     setLocalStatus((prev) => ({
//       ...prev,
//       [mentorId]: newStatus,
//     }));
//     await updateMentorStatus({ id: mentorId, active: newStatus });
//   };


//   const handleButtonClick = (mentorId: string) => {
//     const selected = mentors.find((m) => m.id === mentorId);
//     if (selected) {
//       const familyDetails = selected.families.map((f) => ({
//         id: f.id,
//         name: f.familyName,
//       }));
//       setSelectedMentorFamilies(familyDetails);
//     }
//   };
//   if (isLoading) return <p>טוען נתונים...</p>;
//   if (error) return <p>שגיאה בטעינת המידע</p>;
//   return (
//     <div className="flex flex-col items-center mt-4">
//       <div className="w-3/4">
//         <table className="min-w-full bg-white border border-gray-300 shadow-lg rounded-lg">
//           <thead className="bg-gray-100">
//             <tr className="text-right text-sm font-semibold text-gray-700">
//               <th className="px-6 py-3 border-b text-right">שם מנטור</th>
//               <th className="px-6 py-3 border-b text-right">מס' משפחות</th>
//               <th className="px-6 py-3 border-b text-right">סטטוס</th>
//               <th className="px-6 py-3 border-b text-right">משפחות בטיפול</th>
//             </tr>
//           </thead>
//           <tbody>
//             {mentors.map((mentor) => (
//               <tr key={mentor.id} className="border-t hover:bg-gray-50">
//                 <td className="px-6 py-4 border-b text-right">{mentor.name}</td>
//                 <td className="px-6 py-4 border-b text-right">{mentor.familyCount}</td>
//                 <td className="px-6 py-4 border-b text-right">
//                   <select
//                     value={localStatus[mentor.id]?.toString() ?? mentor.active.toString()}
//                     onChange={(e) => handleStatusChange(mentor.id, e.target.value)}
//                     className="px-2 py-1 rounded border border-gray-300 text-sm focus:outline-none focus:ring focus:ring-emerald-200"
//                   >
//                     <option value="true">פעיל</option>
//                     <option value="false">לא פעיל</option>
//                   </select>
//                 </td>
//                 <td className="px-6 py-4 border-b text-right">
//                   <button
//                     onClick={() => handleButtonClick(mentor.id)}
//                     className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
//                   >
//                     לרשימת המשפחות
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {selectedMentorFamilies && (
//         <div className="mt-6 w-3/4 bg-gray-50 p-4 rounded shadow text-right">
//           <h2 className="text-lg font-semibold mb-2">משפחות בטיפול:</h2>
//           <ul className="list-disc pr-6">
//             {selectedMentorFamilies.map((family) => (
//               <li key={family.id}>
//                 <Link
//                   to={`/families/${family.id}`}
//                   className="text-blue-600 hover:underline"
//                 >
//                   {family.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { useGetMentorsQuery, useUpdateMentorStatusMutation } from "../api/adminApi";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearch } from "../store/slices/mentorsFiltersSlice";

export const MentorsTable = () => {
  const dispatch = useDispatch();
  const { data: mentors = [], isLoading, error } = useGetMentorsQuery();
  const [selectedMentorFamilies, setSelectedMentorFamilies] = useState<{ id: string; name: string }[] | null>(null);
  const [localStatus, setLocalStatus] = useState<{ [id: string]: boolean }>(() =>
    Object.fromEntries(mentors.map((m) => [m.id, m.active]))
  );
  const [updateMentorStatus] = useUpdateMentorStatusMutation();
  const search = useSelector((state: RootState) => state.mentorsFilters.search.trim().toLowerCase());

  const handleStatusChange = async (mentorId: string, newValue: string) => {
    const newStatus = newValue === "true";
    setLocalStatus((prev) => ({
      ...prev,
      [mentorId]: newStatus,
    }));
    await updateMentorStatus({ id: mentorId, active: newStatus });
  };

  const handleButtonClick = (mentorId: string) => {
    const selected = mentors.find((m) => m.id === mentorId);
    if (selected) {
      const familyDetails = selected.families.map((f) => ({
        id: f.id,
        name: f.familyName,
      }));
      setSelectedMentorFamilies(familyDetails);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  const filteredMentors = mentors.filter((mentor) =>
    mentor.name.toLowerCase().includes(search) ||
    mentor.families.some(f => f.familyName.toLowerCase().includes(search))
  );

  if (isLoading) return <p>טוען נתונים...</p>;
  if (error) return <p>שגיאה בטעינת המידע</p>;

  return (
    <div className="flex flex-col items-center mt-4">
      <input
        type="text"
        placeholder="חפש מנטור או משפחה..."
        value={search}
        onChange={handleSearchChange}
        className="border p-1 rounded w-1/2 mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <div className="w-3/4">
        <table className="min-w-full bg-white border border-primary shadow-lg rounded-lg">
          <thead className="bg-gray-200">
            <tr className="text-right text-sm font-semibold text-gray-800">
              <th className="px-6 py-3 border-b">שם מנטור</th>
              <th className="px-6 py-3 border-b">מס' משפחות</th>
              <th className="px-6 py-3 border-b">סטטוס</th>
              <th className="px-6 py-3 border-b">משפחות בטיפול</th>
            </tr>
          </thead>
          <tbody>
            {filteredMentors.map((mentor) => (
              <tr key={mentor.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 border-b text-right">{mentor.name}</td>
                <td className="px-6 py-4 border-b text-right">{mentor.familyCount}</td>
                <td className="px-6 py-4 border-b text-right">
                  <select
                    value={localStatus[mentor.id]?.toString() ?? mentor.active.toString()}
                    onChange={(e) => handleStatusChange(mentor.id, e.target.value)}
                    className="px-2 py-1 rounded border border-gray-300 text-sm focus:outline-none focus:ring focus:ring-emerald-200"
                  >
                    <option value="true">פעיל</option>
                    <option value="false">לא פעיל</option>
                  </select>
                </td>
                <td className="px-6 py-4 border-b text-right">
                  <button
                    onClick={() => handleButtonClick(mentor.id)}
                    className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark transition"
                  >
                    לרשימת המשפחות
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedMentorFamilies && (
        <div className="mt-6 w-3/4 bg-gray-50 p-4 rounded shadow text-right">
          <h2 className="text-lg font-semibold mb-2">משפחות בטיפול:</h2>
          <ul className="list-disc pr-6">
            {selectedMentorFamilies.map((family) => (
              <li key={family.id}>
                <Link to={`/families/${family.id}`} className="text-blue-600 hover:underline">
                  {family.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};






