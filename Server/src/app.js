import cors from 'cors';
import express from 'express';
import { errorHandler } from '../data/assets.js';
import cookieParser from 'cookie-parser';
const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN ,credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Register routes and other middleware first...
app.get('/', (req, res) => {
  res.send('server is running');
});

// Register last so it can handle errors from earlier middleware/routes
app.use(errorHandler);






export default app;
