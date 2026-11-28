import IndustryService from '../services/IndustryService';
import logger from '../config/logger';

const createIndustry = async (industryData: Object) => {
  logger.info("Attempting to create industry");
  const result = await IndustryService.createIndustry(industryData);
  if (result.acknowledged) {
    logger.info("Industry created successfully");
    return result;
  }
  else {
    logger.error("Failed to create industry")
    throw new Error("Failed to create industry");
  }
}

const getAllIndustries = async () => {
  logger.info("Attempting to retrieve all industries");
  const result = await IndustryService.getAllIndustries();
  if (result) {
    logger.info("Industries retrieved successfully");
    return result;
  }
  else {
    logger.error("Failed to retrieve industries")
    throw new Error("Failed to retrieve industries");
  }
}

export default {
  createIndustry,
  getAllIndustries
}
