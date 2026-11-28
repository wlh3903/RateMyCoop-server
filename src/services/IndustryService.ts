import { collections } from '../server/database';
import IndustrySchemas from '../validations/Industry';
import logger from '../config/logger';

const createIndustry = async (industryData: Object) => {
  logger.info("Validating industry data");
  const { error, value } = IndustrySchemas.create.validate(industryData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.industries;
  logger.info("Inserting industry data into MongoDB");
  const result = await collection.insertOne(value);
  return result;
}

const getAllIndustries = async () => {
  logger.info("Retrieving all industries from MongoDB");
  const collection = collections.industries;
  const result = await collection.find({}).toArray();
  logger.info({ count: result.length }, "Industries retrieved successfully");
  return result;
}

export default {
  createIndustry,
  getAllIndustries
}
