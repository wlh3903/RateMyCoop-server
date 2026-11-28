import { collections } from '../server/database';
import CompanySchemas from '../validations/Company';

const createCompany = async (companyData: Object) => {
  console.log("Validating company data");
  const { error, value } = CompanySchemas.create.validate(companyData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.companies;
  console.log("Inserting company data into MongoDB:", value);
  const result = await collection.insertOne(value);
  return result;
}

const getAllCompanies = async () => {
  console.log("Retrieving all companies from MongoDB");
  const collection = collections.companies;
  const result = await collection.find({}).toArray();
  console.log("Companies retrieved successfully:", result);
  return result;
}

export default {
  createCompany,
  getAllCompanies
}
