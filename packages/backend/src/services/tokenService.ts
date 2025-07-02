import jwt from 'jsonwebtoken';
export const createRefreshToken = (user: any) => {
  return jwt.sign(
    {
      id:user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
    },
    process.env.REFRESH_TOKEN_SECRET!,
    {
      expiresIn: '7d',
    }
  );
};
