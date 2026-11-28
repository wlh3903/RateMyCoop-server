import Router from 'express';

import CompanyRouter from './company.routes';
import UserRouter from './user.routes';

const router = Router();
const baseCompanyRoute = '/api/companies';
const baseUserRoute = '/api/users';

router.use(baseUserRoute, UserRouter);
router.use(baseCompanyRoute, CompanyRouter);

export default router;