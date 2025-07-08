// import { Request, Response, NextFunction } from 'express';
// import { verify, JwtPayload } from 'jsonwebtoken';

// const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;
// if (!JWT_SECRET) {
//   throw new Error('ACCESS_TOKEN_SECRET is not defined');
// }

// export interface UserPayload extends JwtPayload {
//   name: string;
//   email: string;
//   role: string;
//   phone: string;
// }

// export interface AuthenticatedRequest extends Request {
//   user?: UserPayload;
// }

// export const authMiddleware = (
//   req: AuthenticatedRequest,
//   res: Response,
//   next: NextFunction
// ) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader?.startsWith('Bearer ')) {
//     return res.status(401).json({ error: 'Unauthorized: Missing token' });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//   const decoded = verify(token, JWT_SECRET) as UserPayload;
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(403).json({ error: 'Forbidden: Invalid or expired token' });
//   }
// };

// export const checkRoleMiddleware = (requiredRole: 'admin' | 'mentor') => {
//   return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
//     if (!req.user) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     if (req.user.role !== requiredRole) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }

//     next();
//   };
// };
import { Request, Response, NextFunction } from 'express';
import { verify, JwtPayload } from 'jsonwebtoken';

const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;
if (!JWT_SECRET) {
  throw new Error('ACCESS_TOKEN_SECRET is not defined');
}

export interface UserPayload extends JwtPayload {
  name: string;
  email: string;
  role: string;
  phone: string;
}

export interface AuthenticatedRequest extends Request {
  user?: UserPayload;
}

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  // שולף את הטוקן מתוך הקוקי בשם 'jwt'
  const token = req.cookies?.jwt;

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }

  try {
    const decoded = verify(token, JWT_SECRET) as UserPayload;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Forbidden: Invalid or expired token' });
  }
};

export const checkRoleMiddleware = (requiredRole: 'admin' | 'mentor') => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    next();
  };
};
