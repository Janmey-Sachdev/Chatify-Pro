//const express = require('express');
// This Code/Comment Above Is For Testing Purposes Only.
import express from "express"
import dotenv from "dotenv"
import authRoutes from "../Routes/auth-routes.js"
import messagesRoutes from "../Routes/messages-routes.js"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000
const __dirname = path.resolve();


app.use("/api/auth", authRoutes);
app.use("/api/messages", messagesRoutes);


app.listen(3000, () => console.log('The App Is Running Perfectely With No Issues And It Is Running On Port 3000 With Nodemon Package.'))