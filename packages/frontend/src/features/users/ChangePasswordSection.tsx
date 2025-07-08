import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useChangePasswordMutation } from "../../api/usersAPI";
import { useState } from "react";
import { CardSimple } from "../../components/UI/Card";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { ChangePasswordValues, changePasswordSchema } from "./changePasswordSchema";

type Props = {
  userId: string;
};

const ChangePasswordSection = ({ userId }: Props) => {
  const [changePassword] = useChangePasswordMutation();
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordValues) => {
    try {
      setError("");
      setSuccess("");
      await changePassword({ userId, body: data }).unwrap();
      setSuccess("הסיסמה עודכנה בהצלחה!");
      reset();
    } catch (err: any) {
      setError(err?.data?.message || "שגיאה בעדכון הסיסמה");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <CardSimple className="w-full max-w-md p-6">
        <h2 className="text-2xl font-semibold text-center mb-6">עדכון סיסמה</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              סיסמה נוכחית
            </label>
            <Input type="password" {...register("oldPassword")} />
            {errors.oldPassword && (
              <p className="text-danger text-sm mt-1">{errors.oldPassword.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              סיסמה חדשה
            </label>
            <Input type="password" {...register("newPassword")} />
            {errors.newPassword && (
              <p className="text-danger text-sm mt-1">{errors.newPassword.message}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary-dark"
            fullWidth
            isLoading={isSubmitting}
          >
            עדכן סיסמה
          </Button>

          {success && (
            <p className="text-success text-center text-sm font-medium">{success}</p>
          )}
          {error && (
            <p className="text-danger text-center text-sm font-medium">{error}</p>
          )}
        </form>
      </CardSimple>
    </div>
  );
};

export default ChangePasswordSection;
