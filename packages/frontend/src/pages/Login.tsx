import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLoginMutation } from '../api/authAPI'
import { setUser } from '../features/auth/authSlice'
import LoginForm from '../components/LoginForm'
import { loginSchema } from '../features/auth/authSchema'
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
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <LoginForm onSubmit={onSubmit} isLoading={isLoading} message={message} error={error} />
    </div>
  )
}

export default Login
