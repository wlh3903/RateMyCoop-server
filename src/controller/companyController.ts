import CompaniesService from '../services/CompaniesService';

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

export default {
  createCompany
}