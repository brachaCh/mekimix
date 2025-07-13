// import { useParams } from 'react-router-dom';
// import { useGetFamilyByIdQuery } from '../api/familyAPI';

// export default function FamilyProfile() {
//   const { id } = useParams<{ id: string }>();
//   const { data: family, isLoading, error } = useGetFamilyByIdQuery(id!);
//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-full py-10">
//         <p className="text-blue-600 text-lg animate-pulse">טוען נתונים...</p>
//       </div>
//     );
//   }
//   if (error) {
//     return (
//       <div className="flex justify-center items-center h-full py-10">
//         <p className="text-red-600 text-lg">שגיאה בטעינת פרטי המשפחה</p>
//       </div>
//     );
//   }
//   if (!family) {
//     return (
//       <div className="flex justify-center items-center h-full py-10">
//         <p className="text-gray-500 text-lg">לא נמצאה משפחה</p>
//       </div>
//     );
//   }
//   return (
//     <div className="max-w-xl mx-auto p-4 sm:p-6 md:p-8 bg-white shadow-lg rounded-lg mt-6">
//       <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-4">
//         משפחת {family.name}
//       </h1>
//       <div className="space-y-3 text-gray-700 text-base md:text-lg">
//         <p><span className="font-semibold">טלפון:</span> {family.phone}</p>
//         {family.email && (
//           <p><span className="font-semibold">אימייל:</span> {family.email}</p>
//         )}
//       </div>
//     </div>
//   );
// }
import { useParams } from 'react-router-dom';

export default function FamilyProfile() {
  const { id } = useParams<{ id: string }>();
  
  // נתוני דמה
  const dummyFamilyData = {
    id: id,
    name: "משפחת כהן",
    phone: "050-1234567",
    email: "cohen@example.com"
  };

  // כאן נוכל לדמות את מצב הטעינה והשגיאות
  const isLoading = false; // לשנות ל-true אם אתה רוצה לדמות טעינה
  const error = false; // לשנות ל-true אם אתה רוצה לדמות שגיאה

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full py-10">
        <p className="text-blue-600 text-lg animate-pulse">טוען נתונים...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="flex justify-center items-center h-full py-10">
        <p className="text-red-600 text-lg">שגיאה בטעינת פרטי המשפחה</p>
      </div>
    );
  }
  
  if (!dummyFamilyData) {
    return (
      <div className="flex justify-center items-center h-full py-10">
        <p className="text-gray-500 text-lg">לא נמצאה משפחה</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6 md:p-8 bg-white shadow-lg rounded-lg mt-6">
      <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-4">
        משפחת {dummyFamilyData.name}
      </h1>
      <div className="space-y-3 text-gray-700 text-base md:text-lg">
        <p><span className="font-semibold">טלפון:</span> {dummyFamilyData.phone}</p>
        {dummyFamilyData.email && (
          <p><span className="font-semibold">אימייל:</span> {dummyFamilyData.email}</p>
        )}
      </div>
    </div>
  );
}
