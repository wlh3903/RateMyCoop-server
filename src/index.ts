import express, { type Request, type Response} from 'express';
import cookieParser from "cookie-parser";
import startServer from './server';
import logger from './config/logger';
import Routes from './routes';
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'API running' });
});

// Use the routes defined in the Routes module
app.use(Routes);

// Start the server
startServer().then(() => {
  app.listen(PORT)
  logger.info({ port: PORT }, "MongoDB connection established and server is running");
}).catch((error: any) => {
  logger.error({ err: error }, 'Failed to start the server');
  process.exit(1);
});
