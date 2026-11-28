import { Router } from 'express';
import CompanyController from '../controllers/companyController';

const router = Router();

router.post('/create', async (req, res) => {
  try {
    const companyData = req.body;
    const result = await CompanyController.createCompany(companyData);
    res.status(201).json({ id: result.insertedId });
  } catch (error: any) {
    switch (error.code) {
      case 11000: // Duplicate key error
        res.status(409).json({
          message: 'Company already exists',
          response: error.errorResponse
        });
        break;
      default:
        res.status(400).json({ message: error.message });
    }
  }
});

router.get('/', async (req, res) => {
  try {
    const companies = await CompanyController.getAllCompanies();
    res.status(200).json(companies);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
})

export default router;