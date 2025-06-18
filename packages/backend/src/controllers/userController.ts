import { Request, Response } from 'express';
import { User } from '../models/userModel'; 

interface AuthenticatedRequest extends Request {
  user?: any; 
}

export const updateSettings = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    const { name, email, phone } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }

    if (phone !== undefined && phone !== null && phone !== '') {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({ message: 'Invalid phone number format.' });
      }
    }

    const updateData: Record<string, any> = {}; 

    if (name) updateData.name = name; 

    const currentUser = await User.findById(userId);
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (currentUser.email !== email) { 
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(409).json({ message: 'Email already in use.' });
      }
      updateData.email = email; 
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'phone')) {
      updateData.phone = phone === '' ? undefined : phone; 
    } else if (currentUser.phone) {
  
    }

    const updatedUser = await User.findOneAndUpdate(
      { _id: userId }, 
      { $set: updateData }, 
      { new: true, runValidators: true } 
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json({ message: 'User settings updated successfully.', user: updatedUser });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
