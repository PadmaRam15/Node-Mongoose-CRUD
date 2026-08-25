import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from './routes/taskRoutes.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT ?? 5000;

app.use(express.json());
app.use(cors());
app.use('/api/tasks', taskRoutes);

async function start(){
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    app.listen(PORT, ()=>{
        console.log(`Server running on port ${PORT}`);
    });
}

start();