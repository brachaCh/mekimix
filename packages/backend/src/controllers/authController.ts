import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createRefreshToken } from '../services/tokenService';
import { supabase } from '../services/supabaseClient';
import { emailService } from "../services/emailService";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!;

export const login = async (req: Request, res: Response) => {

const { email, password } = req.body;

if (!email || !password)
  return res.status(400).json({ message: 'שדות חובה חסרים' });

const { data: user, error } = await supabase
  .from('users')
  .select('*')
  .eq('email', email)
  .single();

if (error || !user || !user.active)
  return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch)
    return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

  const accessToken = jwt.sign(
    { id:user.id,name: user.name, email: user.email, role: user.role, phone: user.phone },
    process.env.ACCESS_TOKEN_SECRET!,
    { expiresIn: '15m' }
  );

  const refreshToken = createRefreshToken(user); 
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/', 
  });

    res.cookie('jwt', accessToken , {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
    path: '/',
  });

  return res.json({message:"התחברת בהצלחה",user:{name:user.name,email:user.email,id:user.id,role:user.role}});
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) 
    return res.status(400).json({ message: "חסר כתובת מייל" });

  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error || !user) {
    return res.json({ message:"אם כתובת האימייל שהזנת קיימת במערכת, נשלח אליך מייל עם קישור לאיפוס הסיסמה. הקישור תקף למשך שעה אחת מרגע שליחתו." });
  }

  const resetToken = jwt.sign({ userId: user.id }, ACCESS_TOKEN_SECRET, { expiresIn: "1h" });

  await emailService.sendResetPasswordEmail(email, resetToken);
  res.json({ message:"אם כתובת האימייל שהזנת קיימת במערכת, נשלח אליך מייל עם קישור לאיפוס הסיסמה. הקישור תקף למשך שעה אחת מרגע שליחתו." });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { token, password } = req.body;

  if (!token || !password) 
    return res.status(400).json({ message: "חסר טוקן או סיסמא  חדשה" });

  try {
    const payload: any = jwt.verify(token, ACCESS_TOKEN_SECRET);
    const userId = payload.userId;

    const hashedPassword = await bcrypt.hash(password, 10);
    const { error } = await supabase
      .from("users")
      .update({ password_hash: hashedPassword }) 
      .eq("id", userId);

    if (error) {
      return res.status(500).json({ message: "שגיאה בעדכון הסיסמה" });
    }

    res.json({ message: "הסיסמה עודכנה בהצלחה" });
  } catch {
    return res.status(400).json({ message: "טוקן לא חוקי או פג תוקף" });
  }
};
