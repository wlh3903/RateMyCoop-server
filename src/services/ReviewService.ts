import { collections } from '../server/database';
import ReviewSchemas from '../validations/Review';
import logger from '../config/logger';

const createReview = async (reviewData: Object) => {
  logger.info("Validating review data");
  const { error, value } = ReviewSchemas.create.validate(reviewData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.reviews;
  logger.info("Inserting review data into MongoDB");
  const result = await collection.insertOne(value);
  return result;
}

export default {
  createReview
}
