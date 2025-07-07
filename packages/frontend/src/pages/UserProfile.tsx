import React, { useState, useEffect } from 'react';
import { z } from 'zod';
import { Heading2, Paragraph } from '../components/UI/Typography';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { useGetUserByIdQuery, useUpdateUserMutation } from '../api/userAPI';
import { useParams } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2, 'נא להזין שם מלא'),
  email: z.string().email('כתובת מייל לא תקינה'),
  phone: z
    .string()
    .regex(/^0\d{9}$/, 'מספר טלפון חייב להכיל 10 ספרות')
    .or(z.literal('').transform(() => '')), // מאפשר ריק
});

const UserProfile = () => {
  const { id } = useParams();
  const { data: user, isLoading, error } = useGetUserByIdQuery(id!);
  const [updateUser] = useUpdateUserMutation();

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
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
    setSaving(true);
    try {
      await updateUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
      }).unwrap();
      setEditMode(false);
    } catch (e) {
      alert('שגיאה בשמירת השינויים');
    }
    setSaving(false);
  };

  if (isLoading) return <Loading />;
  if (error || !user) return <ErrorMessage message="שגיאה בטעינת המשתמש" />;

  return (
    <div
      dir="rtl"
      className="flex justify-center items-center min-h-screen bg-gradient-to-br from-[#eaf8ec] to-[#f6f8f7]"
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-card p-0">
        <form className="flex flex-col items-center px-8 pb-8">
          <Heading2 className="text-primary font-bold text-3xl mt-10 mb-10">פרופיל משתמש</Heading2>
          <ProfileRow
            label="שם"
            value={
              editMode ? (
                <ProfileInput
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                />
              ) : (
                <span className="text-base text-gray-900">{user.name}</span>
              )
            }
          />
          <ProfileRow
            label="אימייל"
            value={
              editMode ? (
                <ProfileInput
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                />
              ) : (
                <span className="text-base text-gray-900">{user.email}</span>
              )
            }
          />
          <ProfileRow
            label="טלפון"
            value={
              editMode ? (
                <ProfileInput
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                />
              ) : (
                <span className="text-base text-gray-900">{user.phone}</span>
              )
            }
          />
          <ProfileRow
            label="התחברות אחרונה"
            value={
              <span className="text-base text-gray-900">
                {user.lastLogin
                  ? new Date(user.lastLogin).toLocaleString('he-IL', {
                    hour: '2-digit',
                    minute: '2-digit',
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                  })
                  : '-'}
              </span>
            }
          />
          <ProfileRow
            label="תפקיד"
            value={<span className="text-base text-gray-700">{user.role}</span>}
          />
          <div className="w-full flex justify-end gap-2 mt-10">
            {editMode ? (
              <>
                <Button
                  onClick={handleSave}
                  variant="primary-dark"
                  type="button"
                  className="w-full rounded-full py-3 text-lg font-bold"
                  isLoading={saving}
                  size="lg"
                  disabled={saving}
                >
                  שמירת שינויים
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  type="button"
                  className="w-full rounded-full py-3 text-lg font-bold"
                  disabled={saving}
                  size="lg"
                >
                  ביטול
                </Button>
              </>
            ) : (
              <Button
                onClick={handleEdit}
                variant="primary-dark"
                type="button"
                className="w-full rounded-full py-3 text-lg font-bold"
                size="lg"
              >
                עריכת פרופיל
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

const ProfileInput = ({
  name,
  value,
  onChange,
  error,
  type = "text",
}: {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
}) => (
  <div className="w-full">
    <Input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className={
        `w-full bg-white border-2 rounded-full px-3 py-1.5 text-base text-gray-900 transition
        ${error ? 'border-danger focus:border-danger focus:ring-danger' : 'border-primary focus:border-primary focus:ring-primary'}
        focus:outline-none focus:ring-1`
      }
    />
    {error && <div className="text-danger text-xs mt-1">{error}</div>}
  </div>
);

const ProfileRow = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="w-full flex items-center gap-2 mb-5">
    <span className="text-gray-600 font-medium text-base min-w-[90px]">{label}:</span>
    <div className="flex-1">{value}</div>
  </div>
);

const Loading = () => (
  <div className="flex justify-center items-center h-64 text-gray-400 text-lg">טוען...</div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="flex justify-center items-center h-64 text-danger font-semibold">{message}</div>
);

export default UserProfile;