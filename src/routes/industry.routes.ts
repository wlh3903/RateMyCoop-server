import { Router } from 'express';
import IndustryController from '../controllers/industryController';

const router = Router();

router.post('/create', async (req, res) => {
  try {
    const industryData = req.body;
    const result = await IndustryController.createIndustry(industryData);
    res.status(201).json({ id: result.insertedId });
  } catch (error: any) {
    switch (error.code) {
      case 11000: // Duplicate key error
        res.status(409).json({
          message: 'Industry already exists',
          response: error.errorResponse
        });
        break;
      default:
        res.status(400).json({ message: error.message });
    }
  }
});

export default router;