import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import UserSchemas from '../validations/User';
import { collections } from '../server/database';
import { UserCreateData, UserLoginData } from '../types/user.types';
import logger from '../config/logger';

const SALT_ROUNDS = 10;

const createUser = async (userData: UserCreateData) => {
  logger.info("Validating user data");
  const { error, value } = UserSchemas.create.validate(userData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  logger.info("Hashing password");
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const hashedPassword = await bcrypt.hash(value.password, salt);
  const userWithHashedPassword = { ...value, password: hashedPassword };
  const collection = collections.users;
  logger.info({ username: value.username }, "Inserting user data into MongoDB");
  const result = await collection.insertOne(userWithHashedPassword);
  return result;
}

const loginUser = async (userData: UserLoginData) => {
  logger.info("Validating login data");
  const { error, value } = UserSchemas.login.validate(userData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.users;
  logger.info({ username: value.username }, "Finding user in MongoDB");
  const user = await collection.findOne(
    { username: value.username },
    { projection: { password: 1, _id: 1 } }
  ) as { password: string, _id: string } | null;
  const { password, _id } = user || {};
  if (!password) {
    throw new Error("User not found");
  }
  logger.info("Comparing passwords");
  const isPasswordValid = await bcrypt.compare(value.password, password);
  if (!isPasswordValid) {
    throw new Error("Invalid password");
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not defined");
  }
  logger.info("Generating JWT token");
  const token = jwt.sign({}, secret, { subject: _id?.toString(), expiresIn: '1h' });
  logger.info("Login successful");
  return { _id, token };
}

export default {
  createUser,
  loginUser
}
