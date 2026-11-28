import Joi from "joi";

const IndustrySchemas = {
  create: Joi.object({
    name: Joi.string().required(),
    description: Joi.string().optional()
  })
};

export default IndustrySchemas;