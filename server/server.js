const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');


app.use(express.json());
app.use(cors());

// connecting to the database
const uri = process.env.ATLAS_URI;

mongoose.connect(uri, {
    useNewUrlParser: true,
    // useUnifiedTopology: true,
});

const connection = mongoose.connection;
connection.on("error", console.error.bind(console, "connection error: "));
connection.once("open", () => {
    console.log("Connected to mongodb");
});
// routes
const routes = require('./routes/routes')

// models
const Model = require('./models/todo')

// listen
app.listen(3001, ()=>{
    console.log('express is running')
})
