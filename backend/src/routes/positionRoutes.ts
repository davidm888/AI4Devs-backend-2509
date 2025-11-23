import { Router } from 'express';
import { getJobApplicationsController } from '../presentation/controllers/positionController';

const router = Router();

router.get('/:id/candidates', getJobApplicationsController);

export default router;
