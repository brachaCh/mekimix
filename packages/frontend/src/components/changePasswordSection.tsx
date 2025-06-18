
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { changePasswordSchema, ChangePasswordInput } from '../features/users/changePassword.schema';
import { useChangePasswordMutation } from '../features/users/usersAPI';

export default function ChangePasswordSection() {
  const { register, handleSubmit, formState: { errors } } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const [changePassword, { isLoading, isSuccess, isError }] = useChangePasswordMutation();

  const onSubmit = (data: ChangePasswordInput) => {
    changePassword({
      password: data.password,
      newPassword: data.newPassword,
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow bg-white">
      <h2 className="text-xl font-bold mb-4 text-center">Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Current Password</label>
          <input {...register('password')} type="password" className="w-full border p-2 rounded" />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">New Password</label>
          <input {...register('newPassword')} type="password" className="w-full border p-2 rounded" />
          {errors.newPassword && <p className="text-red-500 text-sm">{errors.newPassword.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Confirm New Password</label>
          <input {...register('confirmPassword')} type="password" className="w-full border p-2 rounded" />
          {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {isLoading ? 'Submitting...' : 'Save Changes'}
        </button>
        {isSuccess && <p className="text-green-600 text-sm mt-2">Password updated successfully</p>}
        {isError && <p className="text-red-600 text-sm mt-2">An error occurred while updating the password</p>}
      </form>
    </div>
  );
}
