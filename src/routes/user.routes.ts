import { Router } from 'express';
import UserController from '../controllers/userController';

const router = Router();

router.post('/create', async (req, res) => {
  try {
    const userData = req.body;
    const result = await UserController.createUser(userData);
    res.status(201).json({ id: result.insertedId });
  } catch (error: any) {
    switch (error.code) {
      case 11000: // Duplicate key error
        res.status(409).json({
          message: 'User already exists',
          response: error.errorResponse
        });
        break;
      default:
        res.status(400).json({ message: error.message });
    }
  }
});

router.post('/login', async (req, res) => {
  try {
    const userData = req.body;
    const result = await UserController.loginUser(userData);
    const token = result.token;
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000
  });
    res.status(200).json({ message: 'Login successful', user: result });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
});

export default router;