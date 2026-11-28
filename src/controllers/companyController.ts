import CompaniesService from '../services/CompanyService';
import logger from '../config/logger';

const createCompany = async (companyData: Object) => {
  logger.info("Attempting to create company");
  const result = await CompaniesService.createCompany(companyData);
  if (result.acknowledged) {
    logger.info("Company created successfully");
    return result;
  }
  else {
    logger.error("Failed to create company")
    throw new Error("Failed to create company");
  }
}

const getAllCompanies = async () => {
  logger.info("Attempting to retrieve all companies");
  const result = await CompaniesService.getAllCompanies();
  if (result) {
    logger.info("Companies retrieved successfully");
    return result;
  }
  else {
    logger.error("Failed to retrieve companies")
    throw new Error("Failed to retrieve companies");
  }
}

export default {
  createCompany,
  getAllCompanies
}
