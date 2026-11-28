import express, { type Request, type Response} from 'express';
import cookieParser from "cookie-parser";
import startServer from './server';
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
  console.log(`MongoDb Connection established. Server is running at http://localhost:${PORT}`);
}).catch((error: any) => {
  console.error('Failed to start the server:', error);
  process.exit(1);
});
