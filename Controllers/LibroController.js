const mongoose = require("mongoose")
const libroSchema = require("../models/Libro")


function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
exports.get = async (req, res) => {
    try {
        var libro = await libroSchema.find();
        res.json(libro);
    } catch (error) {
        console.log(error);
    }}

exports.getByName  = async (req,res) => {
var titulo = req.query.titulo;
    try {
        var nombreFiltrado = escaparRegex(titulo);
        const libros = await Libro.find({
            titulo: { $regex: nombre, $options: "i" }
        });
        res.json(libros);
     } catch (error) {
        console.log(error)
    }
}

exports.post = async (req,res) =>{
try {
    var libroAgregado = await new libroSchema(req.body);
    var saveProduct = await libroAgregado.save();
    res.status(210).json(savedProduct);
} catch (error) {
    console.log(error)
}

}