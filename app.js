require('dotenv').config();
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
mongoose = require('mongoose')
const connString = process.env.ConnString;
const rutasEmpleados = require("./Routes/EmpleadosRoutes.js")
const rutasLibros = require("./Routes/LibrosRoutes.js")

app.use(express.static(path.join(__dirname, "View/Html"), { index: "Index.html" }))
app.use("/Css", express.static(path.join(__dirname, "View/Css")))
app.use("/Src", express.static(path.join(__dirname, "View/Src")))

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