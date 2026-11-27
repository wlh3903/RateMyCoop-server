import Joi from 'joi';

const CompanySchemas = {
  create: Joi.object({
    name: Joi.string().required(),
    website: Joi.string().uri().required(),
    industries: Joi.array().items(Joi.string()).required(),
    description: Joi.string().optional(),
    locations: Joi.array().items(Joi.string()).required()
  })
}

export default CompanySchemas;