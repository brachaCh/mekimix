import { useDispatch } from 'react-redux'
import { useLoginMutation } from '../api/authAPI'
import { setUser } from '../features/auth/authSlice'
import LoginForm from '../components/LoginForm'
import { loginSchema } from '../features/auth/authSchema'
import { useState } from 'react'
import { z } from 'zod'

type FormData = z.infer<typeof loginSchema>

const Login = () => {
  const dispatch = useDispatch()
  const [login, { isLoading }] = useLoginMutation()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const onSubmit = async (data: FormData) => {
    try {
      const res = await login(data).unwrap()
      dispatch(setUser(res.user))
      setMessage(res.message || "Logged in successfully")
      setError("")
      setTimeout(() => setMessage(""), 5000)
    } catch (err: any) {
      setMessage("")
      setError(err?.data?.message || "Login failed. Please try again.")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-teal-200">
      <div
        className="w-full max-w-md px-8 py-6 bg-white rounded-lg border-2"
        style={{
          borderColor: 'rgb(14, 195, 1)', 
          boxShadow: '0 8px 24px rgba(14, 195, 1, 0.25)', 
        }}
      >

        <div className="flex justify-center mb-6">
          <img
            src='/logo.jpg'
            alt="Logo"
            className="w-40 h-auto object-contain"
          />
        </div>

        <LoginForm
          onSubmit={onSubmit}
          isLoading={isLoading}
          message={message}
          error={error}
        />
      </div>
    </div>
  )
}

export default Login
