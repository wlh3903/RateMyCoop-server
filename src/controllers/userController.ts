import UserService from '../services/UserService';
import { UserCreateData, UserLoginData } from '../types/user.types';
import logger from '../config/logger';

const createUser = async (userData: UserCreateData) => {
  logger.info("Attempting to create user");
  const result = await UserService.createUser(userData);
  if (result.acknowledged) {
    logger.info("User created successfully");
    return result;
  }
  else {
    logger.error("Failed to create user")
    throw new Error("Failed to create user");
  }
}

const loginUser = async (userData: UserLoginData) => {
  logger.info("Attempting to login user");
  const result = await UserService.loginUser(userData);
  if (result) {
    logger.info("User logged in successfully");
    return result;
  }
  else {
    logger.error("Failed to login user")
    throw new Error("Failed to login user");
  }
}

export default {
  createUser,
  loginUser
}
