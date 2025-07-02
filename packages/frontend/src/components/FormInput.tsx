import { InputHTMLAttributes } from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  register: UseFormRegisterReturn
  error?: string
}

const FormInput = ({ label, register, error, ...rest }: Props) => {
  return (
    <div className="mb-5">
      <label className="block text-gray-700 mb-1">{label}</label>
      <input
        {...register}
        {...rest}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}

export default FormInput
