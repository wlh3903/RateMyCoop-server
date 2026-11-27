import { getCollection } from '../server/database';
import CompanySchemas from '../validations/Company';

const COMPANY_COLLECTION = 'companies';

const createCompany = async (companyData: Object) => {
  console.log("Validating company data");
  const { error, value } = CompanySchemas.create.validate(companyData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = getCollection(COMPANY_COLLECTION);
  console.log("Inserting company data into MongoDB:", value);
  const result = await collection.insertOne(value);
  return result;
}

export default {
  createCompany
}
