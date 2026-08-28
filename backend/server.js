import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contactRoutes.js';

import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);



dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/contacts', contactRoutes)

mongoose.connect(process.env.MONGO_URI)

.then(()=>{
    console.log('MongoDB connected');
    const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`server running at port ${PORT}`))

   
})
.catch((err)=>console.log(err));

