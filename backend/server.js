import express from 'express';
import fileUpload from 'express-fileupload';
import { classifyImage } from './controllers/classifyController.js';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(fileUpload());

// Routes
app.post('/api/classify', classifyImage);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});