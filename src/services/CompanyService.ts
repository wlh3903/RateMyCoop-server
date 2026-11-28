import { collections } from '../server/database';
import CompanySchemas from '../validations/Company';
import logger from '../config/logger';

const createCompany = async (companyData: Object) => {
  logger.info("Validating company data");
  const { error, value } = CompanySchemas.create.validate(companyData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.companies;
  logger.info("Inserting company data into MongoDB");
  const result = await collection.insertOne(value);
  return result;
}

const getAllCompanies = async () => {
  logger.info("Retrieving all companies from MongoDB");
  const collection = collections.companies;
  const result = await collection.find({}).toArray();
  logger.info({ count: result.length }, "Companies retrieved successfully");
  return result;
}

export default {
  createCompany,
  getAllCompanies
}
