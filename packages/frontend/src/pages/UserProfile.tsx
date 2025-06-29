import { useParams } from 'react-router-dom';
import { useGetUserByIdQuery } from '../features/users/usersAPI';
import { User } from '../../../shared/src/types/User';

const UserProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, error } = useGetUserByIdQuery(id!);

  if (isLoading) return <div className="flex justify-center items-center h-64 text-lg">טוען...</div>;
  if (error) return <div className="flex justify-center items-center h-64 text-red-600">שגיאה בטעינת המשתמש</div>;
  if (!user) return <div className="flex justify-center items-center h-64 text-gray-500">משתמש לא נמצא</div>;

  return (
    <div dir="rtl" className="max-w-md mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-3xl font-bold">
          {user.name?.charAt(0) || '?'}
        </div>
        <h2 className="text-2xl font-bold mt-4 text-blue-800">פרופיל משתמש</h2>
      </div>

      <div className="mt-6 space-y-4 text-right">
        <ProfileRow label="שם" value={user.name} />
        <ProfileRow label="אימייל" value={user.email} />
        <ProfileRow label="טלפון" value={user.phone || '-'} />
        <ProfileRow
          label="התחברות אחרונה"
          value={user.lastLogin ? new Date(user.lastLogin).toLocaleString('he-IL') : '-'}
        />
        <ProfileRow label="תפקיד" value={user.role} />
        <ProfileRow
          label="סטטוס"
          value={user.active ? 'פעיל' : 'לא פעיל'}
          color={user.active ? 'text-green-600' : 'text-red-600'}
        />
        <ProfileRow
          label="נוצר בתאריך"
          value={user.createdAt ? new Date(user.createdAt).toLocaleString('he-IL') : '-'}
        />
        <ProfileRow
          label="עודכן לאחרונה"
          value={user.updatedAt ? new Date(user.updatedAt).toLocaleString('he-IL') : '-'}
        />
      </div>
    </div>
  );
};

const ProfileRow = ({
  label,
  value,
  color = 'text-gray-900',
}: {
  label: string;
  value: string;
  color?: string;
}) => (
  <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-2">
    <div className="text-gray-700 font-medium">{label}:</div>
    <div className={`text-sm font-semibold ${color}`}>{value}</div>
  </div>
);

export default UserProfile;

// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { useQuery } from '@tanstack/react-query';

// export enum UserRole {
//   MENTOR = 'mentor',
//   ADMIN = 'admin',
// }

// export interface User {
//   id?: string;
//   name: string;
//   email: string;
//   passwordHash: string;
//   role: UserRole;
//   phone?: string;
//   lastLogin?: string | null;
// }

// const fetchUser = async (id: string): Promise<User> => {
//   return {
//     id,
//     name: 'אילה פרנק',
//     email: 'test@example.com',
//     passwordHash: '',
//     role: UserRole.MENTOR,
//     phone: '050-0000000',
//     lastLogin: new Date().toISOString(),
//   };
// };


// const UserProfile = () => {
//   const { id } = useParams<{ id: string }>();
//   const { data: user, isLoading, error } = useQuery<User, Error>({
//     queryKey: ['user', id],
//     queryFn: () => fetchUser(id!),
//     enabled: !!id,
//   });

//   if (isLoading) return <Loading />;
//   if (error || !user) return <ErrorMessage message="שגיאה בטעינת המשתמש" />;

//   return (
//     <div className="max-w-md mx-auto mt-12 bg-gray-50 rounded-2xl shadow-md p-8 text-right" dir="rtl">
//       <div className="flex flex-col items-center">
//         <div className="w-16 h-16 rounded-full bg-[#61CE70] flex items-center justify-center text-white text-2xl font-semibold shadow-sm">
//           {user.name?.charAt(0) || '?'}
//         </div>

//         <h2 className="mt-4 text-2xl font-bold text-[#477AAC]">פרופיל משתמש</h2>
//       </div>

//       <div className="mt-8 space-y-5">
//         <ProfileRow label="שם" value={user.name} />
//         <ProfileRow label="אימייל" value={user.email} />
//         <ProfileRow label="טלפון" value={user.phone || '-'} />
//         <ProfileRow
//           label="התחברות אחרונה"
//           value={user.lastLogin ? new Date(user.lastLogin).toLocaleString('he-IL') : '-'}
//         />
//         <ProfileRow label="תפקיד" value={user.role} />
//       </div>
//     </div>
//   );
// };

// const ProfileRow = ({
//   label,
//   value,
// }: {
//   label: string;
//   value: string;
// }) => (
//   <div className="flex justify-between border-b border-gray-200 pb-2">
//     <div className="font-medium text-gray-800">{label}:</div>
//     <div className="font-semibold text-gray-700">{value}</div>
//   </div>
// );

// const Loading = () => (
//   <div className="flex justify-center items-center h-64 text-gray-600 text-lg">טוען...</div>
// );

// const ErrorMessage = ({ message }: { message: string }) => (
//   <div className="flex justify-center items-center h-64 text-red-600 font-semibold">{message}</div>
// );

// export default UserProfile;
