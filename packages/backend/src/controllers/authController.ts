import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createAccessToken, createRefreshToken, createResetPasswordToken, setAuthCookies } from '../services/tokenService';
import { supabase } from '../services/supabaseClient';
import { emailService } from "../services/emailService";

interface RefreshTokenPayload {
  id: string;
  iat: number;
  exp: number;
}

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

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  setAuthCookies(res,accessToken,refreshToken)

  return res.json({ message: "התחברת בהצלחה", user: { name: user.name, email: user.email, id: user.id, role: user.role } });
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
    return res.json({ message: "אם כתובת האימייל שהזנת קיימת במערכת, נשלח אליך מייל עם קישור לאיפוס הסיסמה. הקישור תקף למשך שעה אחת מרגע שליחתו." });
  }

  const resetToken = createResetPasswordToken(user.id)

  await emailService.sendResetPasswordEmail(email, resetToken);

  return res.json({ message: "אם כתובת האימייל שהזנת קיימת במערכת, נשלח אליך מייל עם קישור לאיפוס הסיסמה. הקישור תקף למשך שעה אחת מרגע שליחתו." });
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

export const handleRefreshToken = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!) as RefreshTokenPayload;
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', decoded.id)
      .single();

    if (!user || error)
      return res.status(401).json({ message: 'Unauthorized' });

    const newAccessToken = createAccessToken(user);
    const newRefreshToken = createRefreshToken(user);

    setAuthCookies(res,newAccessToken,newRefreshToken)

    return res.json({ message: "ריענון הטוקן עבר בהצלחה", user:{ name: user.name, email: user.email, id: user.id, role: user.role }});
  } catch (err) {
    res.status(403).json({ message: 'Forbidden' });
  }
};
