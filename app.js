require('dotenv').config();
const express = require("express");
const app = express();
app.use(express.json());
mongoose = require('mongoose')
const connString = process.env.ConnString;
const rutasEmpleados = require("./Routes/EmpleadosRoutes.js")
const rutasLibros = require("./Routes/LibrosRoutes.js")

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

app.use("/api", rutasEmpleados)
app.use("/api", rutasLibros)

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});