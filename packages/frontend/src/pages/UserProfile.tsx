import { useParams } from 'react-router-dom';
import { useGetUserByIdQuery } from '../features/users/usersAPI';

const UserProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, error } = useGetUserByIdQuery(id!);

  if (isLoading) return <Loading />;
  if (error || !user) return <ErrorMessage message="שגיאה בטעינת המשתמש" />;

  return (
    <div dir="rtl" className="max-w-md mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-green-400 flex items-center justify-center text-white text-3xl font-bold shadow">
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

const Loading = () => (
  <div className="flex justify-center items-center h-64 text-gray-600 text-lg">טוען...</div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="flex justify-center items-center h-64 text-red-600 font-semibold">{message}</div>
);

export default UserProfile;
