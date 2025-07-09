import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';

interface AuthenticatedRequest extends Request {
  user?: any;
}

export const updateUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { name, email, phone ,address, notifications } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    if (phone !== undefined && phone !== null && phone !== '') {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({ message: 'Phone number must be 10 digits.' });
      }
    }

    const { data: currentUser, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !currentUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (currentUser.email !== email) {
      const { data: emailExists } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single();
      if (emailExists) {
        return res.status(409).json({ message: 'Email already in use.' });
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
  if (typeof notifications !== 'object' || notifications === null) {
    return res.status(400).json({ message: 'Invalid notifications format.' });
  }

  const allowedNotificationChannels = ['email', 'inApp'];
  const filteredNotifications: Record<string, boolean> = {};

  for (const key of Object.keys(notifications)) {
    if (allowedNotificationChannels.includes(key) && typeof notifications[key] === 'boolean') {
      filteredNotifications[key] = notifications[key];
    }
  }

  updateData.notifications = filteredNotifications;
}


    const { data: updatedUser, error: updateError } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (updateError || !updatedUser) {
      return res.status(500).json({ message: 'Failed to update user.' });
    }

    res.status(200).json({ message: 'User settings updated successfully.', user: updatedUser });
  } catch (error) {
    console.error('Error updating user settings:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};


export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
