import { Router } from 'express';
import * as leadsController from '../controllers/leadsController';
import { exportLeadsCsv } from '../controllers/leadsExportController';
import { authMiddleware } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['admin', 'sales_user']));

router.get('/', leadsController.listLeads);
router.post('/export/csv', exportLeadsCsv);
router.post('/', leadsController.createLead);
router.get('/:id', leadsController.getLead);
router.put('/:id', leadsController.updateLead);
router.delete('/:id', leadsController.deleteLead);

export default router;
