import UserService from '../services/UserService';
import { UserCreateData, UserLoginData } from '../types/user.types';

const createUser = async (userData: UserCreateData) => {
  console.log("Attempting to create user");
  const result = await UserService.createUser(userData);
  if (result.acknowledged) {
    console.log("User created successfully:", result);
    return result;
  }
  else {
    console.error("Failed to create user")
    throw new Error("Failed to create user");
  }
}

const loginUser = async (userData: UserLoginData) => {
  console.log("Attempting to login user");
  const result = await UserService.loginUser(userData);
  if (result) {
    console.log("User logged in successfully:", result);
    return result;
  }
  else {
    console.error("Failed to login user")
    throw new Error("Failed to login user");
  }
}

export default {
  createUser,
  loginUser
}