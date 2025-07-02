import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createRefreshToken } from '../services/tokenService';
import { supabase } from '../services/supabaseClient';

export const login = async (req: Request, res: Response) => {

 const { email, password } = req.body;
if (!email || !password)
  return res.status(400).json({ message: 'שדות חובה חסרים' });

const { data: user, error } = await supabase
  .from('users')
  .select('*')
  .eq('email', email)
  .single();
if (error || !user || !user.isActive)
  return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch)
    return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

  const accessToken = jwt.sign(
    { id:user._id,name: user.name, email: user.email, role: user.role, phone: user.phone },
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

  return res.json({message:"logged in successfully",user:{name:user.name,email:user.email,id:user._id,role:user.role}})
;
};

