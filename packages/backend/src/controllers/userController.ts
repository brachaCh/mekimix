import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import bcrypt from 'bcryptjs';

interface AuthenticatedRequest extends Request {
  user?: any;
}
export const updateUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { name, email, phone, address, notifications } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'חובה להזין שם ודוא"ל.' });
    }

    if (phone !== undefined && phone !== null && phone !== '') {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({ message: 'מספר הטלפון חייב להכיל 10 ספרות.' });
      }
    }

    const { data: currentUser, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !currentUser) {
      return res.status(404).json({ message: 'המשתמש לא נמצא.' });
    }

    if (currentUser.email !== email) {
      const { data: emailExists } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single();

      if (emailExists) {
        return res.status(409).json({ message: 'כתובת הדוא"ל כבר בשימוש.' });
      }
    }

    const updateData: Record<string, any> = { name, email };

    if (Object.prototype.hasOwnProperty.call(req.body, 'phone')) {
      updateData.phone = phone === '' ? null : phone;
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'address')) {
      updateData.address = address === '' ? null : address;
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'notifications')) {
      if (typeof notifications !== 'boolean') {
        return res.status(400).json({ message: 'השדה notifications חייב להיות מסוג בוליאני.' });
      }
      updateData.notifications = notifications;
    }

    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (updateError || !updatedUser) {
      return res.status(500).json({ message: 'אירעה שגיאה בעת עדכון המשתמש.', updateError });
    }

    res.status(200).json({ message: 'ההגדרות עודכנו בהצלחה.', user: updatedUser });
  } catch (error) {
    console.error('שגיאה בעדכון המשתמש:', error);
    res.status(500).json({ message: 'שגיאה פנימית בשרת.' });
  }
};


// export const updateUser = async (req: AuthenticatedRequest, res: Response) => {
//   try {
//     const userId = req.user?.id;
//     const { name, email, phone ,address, notifications } = req.body;

//     if (!name || !email) {
//       return res.status(400).json({ message: 'חובה להזין שם ודוא"ל.' });
//     }

//     if (phone !== undefined && phone !== null && phone !== '') {
//       const phoneRegex = /^\d{10}$/;
//       if (!phoneRegex.test(phone)) {
//         return res.status(400).json({ message: 'מספר הטלפון חייב להכיל 10 ספרות.' });
//       }
//     }

//     const { data: currentUser, error } = await supabase
//       .from('users')
//       .select('*')
//       .eq('id', userId)
//       .single();

//     if (error || !currentUser) {
//       return res.status(404).json({ message: 'המשתמש לא נמצא.' });
//     }

//     if (currentUser.email !== email) {
//       const { data: emailExists } = await supabase
//         .from('users')
//         .select('id')
//         .eq('email', email)
//         .single();
//       if (emailExists) {
//         return res.status(409).json({ message: 'כתובת הדוא"ל כבר בשימוש.' });
//       }
//     }

//     const updateData: Record<string, any> = { name, email };

//     if (Object.prototype.hasOwnProperty.call(req.body, 'phone')) {
//       updateData.phone = phone === '' ? null : phone;
//     }
// if (Object.prototype.hasOwnProperty.call(req.body, 'address')) {
//   updateData.address = address === '' ? null : address;
// }

// if (Object.prototype.hasOwnProperty.call(req.body, 'notifications')) {
//   if (typeof notifications !== 'object' || notifications === null) {
//     return res.status(400).json({ message: 'Invalid notifications format.' });
//   }

//   const allowedNotificationChannels = ['email', 'inApp'];
//   const filteredNotifications: Record<string, boolean> = {};

//   for (const key of Object.keys(notifications)) {
//     if (allowedNotificationChannels.includes(key) && typeof notifications[key] === 'boolean') {
//       filteredNotifications[key] = notifications[key];
//     }
//   }

//   updateData.notifications = filteredNotifications;
// }


//     const { data: updatedUser, error: updateError } = await supabase
//       .from('users')
//       .update(updateData)
//       .eq('id', userId)
//       .select()
//       .single();

//     if (updateError || !updatedUser) {
//       return res.status(500).json({ message: 'אירעה שגיאה בעת עדכון המשתמש.',updateError });
//     }

//     res.status(200).json({ message: 'ההגדרות עודכנו בהצלחה.', user: updatedUser });
//   } catch (error) {
//     console.error('שגיאה בעדכון המשתמש:', error);
//     res.status(500).json({ message: 'שגיאה פנימית בשרת.' });
//   }
// };

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !user) {
      return res.status(404).json({ message: 'המשתמש לא נמצא.' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('שגיאה בשליפת משתמש לפי מזהה:', error);
    res.status(500).json({ message: 'שגיאה פנימית בשרת.' });
  }
};

export const updatePassword = async (req: AuthenticatedRequest, res: Response) => {
  const { oldPassword, newPassword } = req.body;
  const userId = req.user.id;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({ message: 'Old password and new password are required' });
  }
  else{
    console.log(oldPassword+" "+newPassword);
  }

  try {
      const { data: user, error: fetchError } = await supabase
          .from('users')
          .select('*')
          .eq('id', userId)
          .single();
      if (fetchError || !user) {
          console.error('Fetch Error:', fetchError);
          return res.status(404).json({ message: 'User not found' });
      }

      const isMatch = await bcrypt.compare(oldPassword, user.password_hash);
      if (!isMatch) {
          return res.status(400).json({ message: 'Old password is incorrect' });
      }

      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      const currentTime = new Date();

      const { error: updateError } = await supabase
          .from('users')
          .update({ password_hash: hashedNewPassword , updated_at: currentTime.toISOString() })
          .eq('id', userId);
      if (updateError) {
          console.error('Update Error:', updateError);
          return res.status(500).json({ message: 'Error updating password' });
      }

      return res.status(200).json({ message: 'Password updated successfully' });
  } 
  catch (error) {
      console.error('Error updating password:', error);
      return res.status(500).json({ message: 'Server error' });
  }
};