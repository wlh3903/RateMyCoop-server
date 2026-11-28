import Joi from 'joi';

const UserSchemas = {
  create: Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
    firstname: Joi.string().required(),
    lastname: Joi.string().required(),
    degree: Joi.string().required(),
    email: Joi.string().email().required()
  }),
  login: Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
  })
};

export default UserSchemas;