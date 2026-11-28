import ReviewServicer from "../services/ReviewService";
import logger from "../config/logger";

const createReview = async (reviewData: Object) => {
  logger.info("Attempting to create review");
  const result = await ReviewServicer.createReview(reviewData);
  if (result.acknowledged) {
    logger.info("Review created successfully");
    return result;
  }
  else {
    logger.error("Failed to create review")
    throw new Error("Failed to create review");
  }
};

export default {
  createReview
};
