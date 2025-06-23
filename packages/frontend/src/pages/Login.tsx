
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLoginMutation } from '../features/auth/useLogin'
import { useDispatch } from 'react-redux'
import { setUser } from '../features/auth/authSlice'
import { useState } from 'react'
import { z } from 'zod'
import { loginSchema } from '../features/auth/authSchema'

type FormData = z.infer<typeof loginSchema>

const Login = () => {
  const dispatch = useDispatch()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(loginSchema) })

  const [login, { isLoading }] = useLoginMutation()

  const onSubmit = async (data: FormData) => {
    try {
      const res = await login(data).unwrap()
      dispatch(setUser(res.user))
      setMessage(res.message || "Logged in successfully")
      setError("")
      setTimeout(() => setMessage(""), 5000)

      //here needs navigation to homepage??
    } catch (err: any) {
      setMessage("")
      setError(err?.data?.message || "Login failed. Please try again.")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">Login</h2>

        <div className="mb-5">
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            {...register('email')}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 mb-1">Password</label>
            <input
              type='password'
              {...register('password')}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
            />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        {message.length&& (
          <p className="text-green-600 mt-4 text-center">{message}</p>
        )}
        {error.length&& (
          <p className="text-red-600 mt-4 text-center">{error}</p>
        )}
      </form>
    </div>
  )
}

export default Login

