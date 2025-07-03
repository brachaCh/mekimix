import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetUserByIdQuery, useUpdateUserMutation } from '../api/userAPI';

import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'נא להזין שם מלא'),
  email: z.string().email('כתובת מייל לא תקינה'),
  phone: z
    .string()
    .regex(/^0\d{9}$/, 'מספר טלפון חייב להכיל 10 ספרות')
    .or(z.literal('').transform(() => '')), // מאפשר ריק
});

const UserProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, error } = useGetUserByIdQuery(id!);
  const [updateUser] = useUpdateUserMutation();

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  React.useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setErrors({});
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleEdit = () => setEditMode(true);

  const handleCancel = () => {
    setEditMode(false);
    if (user) {
      setForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setErrors({});
    }
  };

  const handleSave = async () => {
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: { [key: string]: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    try {
      const res = await updateUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
      });
      if (res && (res as any).error) {
        alert('שגיאה בשמירת השינויים');
      } else {
        setEditMode(false);
      }
    } catch {
      alert('שגיאה בשמירת השינויים');
    }
  };

  if (isLoading) return <Loading />;
  if (error || !user) return <ErrorMessage message="שגיאה בטעינת המשתמש" />;

  return (
    <div dir="rtl" className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm rounded-3xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full border-2 border-primary bg-gradient-to-tr from-primary to-success flex items-center justify-center text-blue-dark text-3xl font-bold shadow-sm">
            {user.name?.charAt(0) || '?'}
          </div>
          <h2 className="mt-4 text-xl font-semibold text-gray-700 tracking-tight">פרופיל משתמש</h2>
        </div>

        <div className="divide-y divide-gray-100 rounded-xl overflow-hidden shadow-none mb-6">
          <ProfileRow
            label="שם"
            value={
              editMode ? (
                <div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full bg-white border ${errors.name ? 'border-red-300' : 'border-gray-200'} rounded-lg px-2 py-1.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary transition`}
                  />
                  {errors.name && <div className="text-red-400 text-xs mt-1">{errors.name}</div>}
                </div>
              ) : (
                <span className="font-normal text-gray-800">{user.name}</span>
              )
            }
            bg
          />
          <ProfileRow
            label="אימייל"
            value={
              editMode ? (
                <div>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full bg-white border ${errors.email ? 'border-red-300' : 'border-gray-200'} rounded-lg px-2 py-1.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary transition`}
                  />
                  {errors.email && <div className="text-red-400 text-xs mt-1">{errors.email}</div>}
                </div>
              ) : (
                <span className="font-normal text-gray-800">{user.email}</span>
              )
            }
          />
          <ProfileRow
            label="טלפון"
            value={
              editMode ? (
                <div>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={`w-full bg-white border ${errors.phone ? 'border-red-300' : 'border-gray-200'} rounded-lg px-2 py-1.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-primary transition`}
                  />
                  {errors.phone && <div className="text-red-400 text-xs mt-1">{errors.phone}</div>}
                </div>
              ) : (
                <span className="font-normal text-gray-800">{user.phone || '-'}</span>
              )
            }
            bg
          />
          <ProfileRow
            label="התחברות אחרונה"
            value={
              <span className="font-normal text-gray-600">
                {user.lastLogin
                  ? new Date(user.lastLogin).toLocaleString('he-IL', { hour: '2-digit', minute: '2-digit', year: 'numeric', month: '2-digit', day: '2-digit' })
                  : '-'}
              </span>
            }
          />
          <ProfileRow
            label="תפקיד"
            value={<span className="font-normal text-gray-600">{user.role}</span>}
            bg
          />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="bg-primary/90 hover:bg-primary text-white font-semibold py-2 px-5 rounded-lg shadow-none transition"
              >
                שמירת שינויים
              </button>
              <button
                onClick={handleCancel}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-5 rounded-lg shadow-none transition"
              >
                ביטול
              </button>
            </>
          ) : (
            <button
              onClick={handleEdit}
              className="bg-primary/90 hover:bg-primary text-white font-semibold py-2 px-5 rounded-lg shadow-none transition"
            >
              עריכת פרופיל
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ProfileRow = ({
  label,
  value,
  color = 'text-gray-900',
  bg = false,
}: {
  label: string;
  value: React.ReactNode;
  color?: string;
  bg?: boolean;
}) => (
  <div className={`flex items-center justify-between px-4 py-3 ${bg ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="text-gray-500 font-medium">{label}:</div>
    <div className={`text-base font-normal ${color}`}>{value}</div>
  </div>
);

const Loading = () => (
  <div className="flex justify-center items-center h-64 text-gray-400 text-lg">טוען...</div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="flex justify-center items-center h-64 text-red-400 font-semibold">{message}</div>
);

export default UserProfile;
