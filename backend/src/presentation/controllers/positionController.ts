import { Request, Response } from 'express';
import { getJobApplications } from '../../application/services/positionService';

export const getJobApplicationsController = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const applications = await getJobApplications(id);
        res.json(applications);
    } catch (error: any) {
        if (error.message === 'Position not found') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
