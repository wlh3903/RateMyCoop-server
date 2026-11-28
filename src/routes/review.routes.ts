import ReviewController from '../controllers/reviewController';
import { Router } from 'express';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const reviewData = req.body;
    const result = await ReviewController.createReview(reviewData);
    res.status(201).json({ id: result.insertedId });
  } catch (error: any) {
    switch (error.code) {
      case 11000: // Duplicate key error
        res.status(409).json({
          message: 'Review already exists',
          response: error.errorResponse
        });
        break;
      default:
        res.status(400).json({ message: error.message });
    }
  }
});

export default router;