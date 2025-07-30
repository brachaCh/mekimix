import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';
import { format, subMonths, startOfMonth } from 'date-fns';
import { startOfYear } from 'date-fns';

export const getFamiliesAddedThisYear = async (req: Request, res: Response) => {
  try {
    const startOfCurrentYear = startOfYear(new Date()).toISOString();

    const { data, error } = await supabase
      .from('families')
      .select('id')
      .gte('created_at', startOfCurrentYear); // סינון לפי תאריך

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({ count: data.length });
  } catch (err) {
    return res.status(500).json({ error: 'שגיאה בשרת' });
  }
};
export const getFamilyProfile = async (req: Request, res: Response) => {
  console.log("getFamilyProfile called with id:", req.params.id);
  try {
    const familyId = req.params.id;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const { data, error } = await supabase
      .from('families')
      .select('*')
      .eq('id', familyId)
      .single();

    if (error) {
      console.error(error);
      return res.status(404).json({ message: 'Family not found' });
    }

    return res.json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateFamily = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const familyId = req.params.id;
    const { name, phone, email, region, maritalStatus, numberOfChildren } = req.body;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const { data, error } = await supabase
      .from('families')
      .update({
        name,
        phone,
        email,
        region,
        marital_status: maritalStatus,
        number_of_children: numberOfChildren,
      })
      .eq('id', familyId)
      .select()
      .single();

    if (error) {
      console.error(error);
      return res.status(400).json({ message: 'Failed to update family' });
    }

    return res.json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteFamily = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const familyId = req.params.id;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const { error } = await supabase
      .from('families')
      .delete()
      .eq('id', familyId);

    if (error) {
      console.error(error);
      return res.status(400).json({ message: 'Failed to delete family' });
    }

    return res.json({ message: 'Family deleted successfully' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateFamilyStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body; 
  const { error } = await supabase
    .from("families")
    .update({ status })
    .eq("id", id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(200).json({ message: "סטטוס עודכן בהצלחה" });
};

export const getAllFamilies = async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('families')
      .select('*');

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const getFinancialSummary = async (req: Request, res: Response) => {
  try {
    const familyId = req.params.id;

    if (!familyId) {
      return res.status(400).json({ message: 'Family ID is required' });
    }

    const twelveMonthsAgo = subMonths(new Date(), 11);
    const startDate = startOfMonth(twelveMonthsAgo).toISOString();

    const { data, error } = await supabase
      .from('financial_data')
      .select('total_income, total_expenses, current_debt_amount, updated_at')
      .eq('id', familyId)
      .gte('updated_at', startDate)
      .order('updated_at', { ascending: true });

    if (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error fetching financial data' });
    }

    const summary = data.map((item) => ({
      month: format(new Date(item.updated_at), 'MMMM'),
      income: item.total_income || 0,
      expenses: item.total_expenses || 0,
      debts: item.current_debt_amount || 0,
    }));

    return res.status(200).json({
      familyId,
      summary,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const createFamilyProfile = async (req: AuthenticatedRequest, res: Response) => {
  const user = req.user!;

  const {
    family,
    name_a,
    name_b,
    residence_location,
    phone,
    email,
    status,
    num_of_children
  } = req.body;

  if (!family || !name_a || !name_b || !residence_location || !phone || !email || !status || !num_of_children)
    return res.status(400).json({ message: "שדות חובה חסרים" });

  const insertObject = {
    family,
    name_a,
    name_b,
    residence_location,
    phone,
    email,
    status,
    num_of_children,
    mentor_id: user.id
  };

  try {
    const { error } = await supabase
      .from('families')
      .insert([insertObject])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        message: error.message || 'שגיאה בשמירת המשפחה',
        error: error
      });
    }

    return res.status(201).json({ message: `משפחת ${family} נוספה בהצלחה` });
  } catch (error: any) {
    console.error(error?.message);
    return res.status(500).json({
      message: 'שגיאה בשמירת המשפחה',
      error: error
    });
  }
};

export const getNewFamiliesThisMonth = async (req: Request, res: Response) => {
  try {
    const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('families')
      .select('*')
      .gte('created_at', firstDayOfMonth)
      .lte('created_at', now);

    if (error) {
      console.error('❌ Supabase fetch error:', error);
      return res.status(500).json({ error: 'שגיאה בשליפת משפחות חדשות' });
    }

    return res.json(data);
  } catch (err) {
    console.error('❌ Unexpected error in getNewFamiliesThisMonth:', err);
    return res.status(500).json({ error: 'שגיאה בלתי צפויה' });
  }
};  
export const getFamiliesMetThisMonth = async (req: Request, res: Response) => {
  try {
    const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
    const now = new Date().toISOString();

    const { data: meetings, error: meetingsError } = await supabase
      .from('meetings')
      .select('family_id')
      .eq('meeting_number', 1)
      .gte('date', firstDayOfMonth)
      .lte('date', now);

    if (meetingsError) {
      console.error('❌ Supabase fetch error:', meetingsError);
      return res.status(500).json({ error: 'שגיאה בשליפת פגישות' });
    }

    const uniqueFamilyIds = [...new Set(meetings.map(m => m.family_id))];

    if (uniqueFamilyIds.length === 0) {
      return res.json([]);
    }

    const { data: families, error: familiesError } = await supabase
      .from('families')
      .select('id, family, name_a, name_b, residence_location, phone, email')
      .in('id', uniqueFamilyIds);

    if (familiesError) {
      console.error('❌ Supabase families error:', familiesError);
      return res.status(500).json({ error: 'שגיאה בשליפת משפחות' });
    }

    return res.json(families);
  } catch (err) {
    console.error('❌ Unexpected error in getFamiliesMetThisMonth:', err);
    return res.status(500).json({ error: 'שגיאה בלתי צפויה' });
  }
};
