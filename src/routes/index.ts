import Router from 'express';

import CompanyRouter from './company.routes';
import UserRouter from './user.routes';
import ReviewRouter from './review.routes';
import IndustryRouter from './industry.routes';

const router = Router();
const baseCompanyRoute = '/api/companies';
const baseUserRoute = '/api/users';
const baseReviewRoute = '/api/reviews';
const baseIndustryRoute = '/api/industries';

router.use(baseUserRoute, UserRouter);
router.use(baseCompanyRoute, CompanyRouter);
router.use(baseReviewRoute, ReviewRouter);
router.use(baseIndustryRoute, IndustryRouter);

export default router;