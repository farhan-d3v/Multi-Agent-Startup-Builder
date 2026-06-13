require('dotenv').config();

const express = require('express');
const cors = require('cors');

const startupRoutes = require('./routes/startup');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/startup', startupRoutes);


app.listen(5000, ()=>{
    console.log("Server is running on port 5000");
})