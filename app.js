require('dotenv').config();
const express = require("express");
const app = express();
app.use(express.json());
mongoose = require('Mongoose')
const connString = process.env.ConnString;
async function conect()
{
    try {
        await mongoose.connect(connString)
        console.log("conectado.")
    } catch (error) {
        console.log(error)
    }    
}
conect();
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});