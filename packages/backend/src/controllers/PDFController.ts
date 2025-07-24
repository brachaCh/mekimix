import { Request, Response } from 'express';
import { getPdfData } from '../services/PDFService';

export const getPdfDataController = async (req: Request, res: Response) => {
  const { meeting_id, family_id } = req.query;

  if (!meeting_id || typeof meeting_id !== 'string' || !family_id || typeof family_id !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid meeting_id or family_id' });
  }

  try {
    const data = await getPdfData(meeting_id, family_id);
    return res.status(200).json(data);
  } catch (error: any) {
    console.error('Error fetching PDF data:', error.message);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
};
