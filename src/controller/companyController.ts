import CompaniesService from '../services/CompanyService';

const createCompany = async (companyData: Object) => {
  console.log("Attempting to create company");
  const result = await CompaniesService.createCompany(companyData);
  if (result.acknowledged) {
    console.log("Company created successfully:", result);
    return result;
  }
  else {
    console.error("Failed to create company")
    throw new Error("Failed to create company");
  }
}

const getAllCompanies = async () => {
  console.log("Attempting to retrieve all companies");
  const result = await CompaniesService.getAllCompanies();
  if (result) {
    console.log("Companies retrieved successfully:", result);
    return result;
  }
  else {
    console.error("Failed to retrieve companies")
    throw new Error("Failed to retrieve companies");
  }
}

export default {
  createCompany,
  getAllCompanies
}