import { Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

export const getMentorDashboardData = (req: Request, res: Response) => {
    console.log('Fetching mentor dashboard data...');
    const dataPath = path.join(__dirname, '../mockData.json');
    fs.readFile(dataPath, 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Error reading data' });
        }
        res.json(JSON.parse(data));
    });
};



