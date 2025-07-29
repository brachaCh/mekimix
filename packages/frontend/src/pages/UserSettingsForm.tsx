import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateUserMutation } from '../api/userAPI';


const schema = z.object({
  name: z.string().min(5, 'השם חייב להיות לפחות 5 תווים'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  phone: z.string().min(10, 'מספר טלפון חייב לכלול לפחות 10 ספרות'),
  address: z.string().optional(),
  notifications: z.object({
    email: z.boolean(),
    inApp: z.boolean(),
  }),
});

type FormData = z.infer<typeof schema>;

export default function UserSettingsForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const [updateUser, { isLoading, isSuccess, isError }] = useUpdateUserMutation();

  const onSubmit = async (data: FormData) => {
    try {
      await updateUser(data).unwrap();  
      console.log('🟢 פרטי המשתמש עודכנו בהצלחה');
      alert('הפרטים עודכנו בהצלחה!');
    } catch (error) {
      console.error('🔴 שגיאה בעדכון פרטי המשתמש', error);
      alert('אירעה שגיאה, נסה שנית');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-semibold mb-6 text-center">עדכון פרטי משתמש</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* שם */}
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right">שם</label>
          <input
            {...register('name')}
            className="mt-1 w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        {/* אימייל */}
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right">אימייל</label>
          <input
            {...register('email')}
            className="mt-1 w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        {/* טלפון */}
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right">טלפון</label>
          <input
            {...register('phone')}
            className="mt-1 w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
        </div>

        {/* מצב טעינה/הצלחה/שגיאה */}
        {isLoading && <p className="text-blue-500 text-sm">טוען...</p>}
        {isError && <p className="text-red-500 text-sm">יש שגיאה בעדכון, אנא נסה שוב</p>}
        {isSuccess && <p className="text-green-500 text-sm">הפרטים עודכנו בהצלחה!</p>}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2 rounded-md transition ${isLoading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
        >
          {isLoading ? 'טוען...' : 'שמור שינויים'}
        </button>
      </form>
    </div>
  );
}
