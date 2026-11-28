import Joi from 'joi';

const ReviewSchemas = {
  create: Joi.object({
    userId: Joi.string().optional(),
    companyId: Joi.string().required(),
    industryId: Joi.string().required(),
    degreeId: Joi.string().required(),
    rating: Joi.number().min(1).max(5).required(),
    reviewText: Joi.string().required(),
    relocation: Joi.boolean().required(),
    paidRelocation: Joi.boolean().when(
      'relocation',
      { is: true, then: Joi.boolean().required(),
        otherwise: Joi.boolean().optional()
      }
    ),
    paid: Joi.boolean().required(),
    salary: Joi.number().when(
      'paid',
      { is: true, then: Joi.number().required(),
        otherwise: Joi.number().optional()
      }
    ),
    jobTitle: Joi.string().required(),
    startDate: Joi.date().required(),
    endDate: Joi.date().required()
  })
};

export default ReviewSchemas;