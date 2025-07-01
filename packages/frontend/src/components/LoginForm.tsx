import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { loginSchema } from '../features/auth/authSchema'
import FormInput from './FormInput'

type FormData = z.infer<typeof loginSchema>

interface Props {
  onSubmit: (data: FormData) => void
  isLoading: boolean
  message: string
  error: string
}

const LoginForm = ({ onSubmit, isLoading, message, error }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(loginSchema) })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">Login</h2>

      <FormInput
        label="Email"
        type="email"
        register={register('email')}
        error={errors.email?.message}
        placeholder="Enter your email"
      />

      <FormInput
        label="Password"
        type="password"
        register={register('password')}
        error={errors.password?.message}
        placeholder="Enter your password"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </button>

      {message && <p className="text-green-600 mt-4 text-center">{message}</p>}
      {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
    </form>
  )
}

export default LoginForm
