import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import UserSchemas from '../validations/User';
import { collections } from '../server/database';
import { UserCreateData, UserLoginData } from '../types/user.types';

const SALT_ROUNDS = 10;

const createUser = async (userData: UserCreateData) => {
  console.log("Validating user data");
  const { error, value } = UserSchemas.create.validate(userData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  console.log("Hashing password");
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const hashedPassword = await bcrypt.hash(value.password, salt);
  const userWithHashedPassword = { ...value, password: hashedPassword };
  const collection = collections.users;
  console.log("Inserting user data into MongoDB:", userWithHashedPassword);
  const result = await collection.insertOne(userWithHashedPassword);
  return result;
}

const loginUser = async (userData: UserLoginData) => {
  console.log("Validating login data");
  const { error, value } = UserSchemas.login.validate(userData);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
  const collection = collections.users;
  console.log("Finding user in MongoDB:", value.username);
  const user = await collection.findOne(
    { username: value.username },
    { projection: { password: 1, _id: 1 } }
  ) as { password: string, _id: string } | null;
  const { password, _id } = user || {};
  if (!password) {
    throw new Error("User not found");
  }
  console.log("Comparing passwords");
  const isPasswordValid = await bcrypt.compare(value.password, password);
  if (!isPasswordValid) {
    throw new Error("Invalid password");
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not defined");
  }
  console.log("Generating JWT token");
  const token = jwt.sign({}, secret, { subject: _id?.toString(), expiresIn: '1h' });
  console.log("Login successful, returning user ID and token");
  return { _id, token };
}

export default {
  createUser,
  loginUser
}