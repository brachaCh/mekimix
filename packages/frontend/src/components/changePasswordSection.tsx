// 📁 src/features/user/components/ChangePasswordSection.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema } from "../schemas/changePasswordSchema";
import { ChangePasswordInputs } from "../types";
// import { useChangePasswordMutation } from "../api/userApi";
import Input from "./UI/Input";
import Button from "./UI/Button";
import { useChangePasswordMutation } from "../api/usersAPI";

const ChangePasswordSection = () => {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ChangePasswordInputs>({
    resolver: zodResolver(changePasswordSchema)
  });

  const onSubmit = async (data: ChangePasswordInputs) => {
    try {
      await changePassword(data).unwrap();
      reset();
      alert("הסיסמה שונתה בהצלחה");
    } catch (err: any) {
      alert(err?.data?.message || "אירעה שגיאה");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-card space-y-4"
    >
      <h2 className="text-2xl font-bold mb-4">שינוי סיסמה</h2>

      <div>
        <label className="block mb-1 font-medium">סיסמה נוכחית</label>
        <Input type="password" {...register("currentPassword")}
               placeholder="הקלד סיסמה נוכחית" />
        {errors.currentPassword && (
          <p className="text-danger text-sm mt-1">{errors.currentPassword.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium">סיסמה חדשה</label>
        <Input type="password" {...register("newPassword")}
               placeholder="הקלד סיסמה חדשה" />
        {errors.newPassword && (
          <p className="text-danger text-sm mt-1">{errors.newPassword.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium">אישור סיסמה</label>
        <Input type="password" {...register("confirmPassword")}
               placeholder="הקלד שוב את הסיסמה" />
        {errors.confirmPassword && (
          <p className="text-danger text-sm mt-1">{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button type="submit" isLoading={isLoading} className="mt-4 w-full">
        שמור שינויים
      </Button>
    </form>
  );
};

export default ChangePasswordSection;
