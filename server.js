require('dotenv').config();
const express = require('express');
const connectToDB = require('./database/database');
const authRoutes = require('./routes/user-routes');
const homeRoute = require('./routes/home-route');
const adminRoute = require('./routes/admin-route');
const uploadRoute = require('./routes/image-route');


const app = express();
const PORT = process.env.PORT || 3000;


connectToDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/home', homeRoute);
app.use('/api/admin', adminRoute);
app.use('/api/image', uploadRoute);



app.listen(PORT, ()=>{
    console.log(`Server is now running at port ${PORT}`);
})


