const mongoose = require("mongoose")
const Libro = require("../models/Libro")


function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
exports.get = async (req, res) => {
    try {
        var libro = await Libro.find();
        res.json(libro);
    } catch (error) {
        console.log(error);
    }}

exports.getByName  = async (req,res) => {
var titulo = req.query.titulo;
    try {
        var nombreFiltrado = escaparRegex(titulo);
        const libros = await Libro.find({
            titulo: { $regex: nombreFiltrado, $options: "i" }
        });
        res.json(libros);
     } catch (error) {
        console.log(error)
    }
}

exports.post = async (req,res) =>{
try {
    var libroAgregado =  new Libro(req.body);
    var saveLibro = await libroAgregado.save();
    res.status(201).json(saveLibro);
} catch (error) {
    console.log(error)
}

}
