import jwt from 'jsonwebtoken';
import { Response } from 'express';

export const createRefreshToken = (user: any) => {
  return jwt.sign(
    {
      id: user.id,
    },
    process.env.REFRESH_TOKEN_SECRET!,
    {
      expiresIn: '7d',
    }
  );
};

export const createAccessToken = (user: any) => {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    },
    process.env.ACCESS_TOKEN_SECRET!,
    {
      expiresIn: '15m'
    }
  )
};

export const createResetPasswordToken = (userId: string) => {
  return jwt.sign(
    { 
      userId 
    },
    process.env.ACCESS_TOKEN_SECRET!,
    { 
      expiresIn: '1h' 
    }
  );
};

export const setAuthCookies = (res: Response, accessToken: string, refreshToken: string) => {
  console.log("************env check*************:", process.env.NODE_ENV);
  console.log("process.env.NODE_ENV:", process.env.NODE_ENV);
  console.log("Access Token:", accessToken);
  console.log("process.env.NODE_ENV === 'production'", process.env.NODE_ENV === 'production');

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'lax' : 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.cookie('jwt', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'lax' : 'strict',
    maxAge: 15 * 60 * 1000,
    path: '/',
  });
};
