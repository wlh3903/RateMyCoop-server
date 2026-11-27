import Router from 'express';

import CompanyController from '../controller/companyController';

const router = Router();
const baseCompanyRoute = '/api/companies';

router.post(`${baseCompanyRoute}/create`, async (req, res) => {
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

export default router;