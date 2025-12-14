const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const express = require("express");
const app = express();
const PORT = 5000;
app.get("/",(req, res) =>{
    res.send("Server is running");
});

app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/user'));
app.use('/api/posts', require('./routes/post'));


app.listen(PORT, () => { console.log('Server running on port 5000')});