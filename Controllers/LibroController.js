const mongoose = require("mongoose")
const Libro = require("../models/Libro")


function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
exports.get = async (req, res) => {
    try {
        var libros = await Libro.find();
        res.json(libros);
    } catch (error) {
        console.log(error);
    }}

exports.getByName  = async (req,res) => {
var titulo = req.params.titulo;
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
     res.status(400).json({ 
            error: "No se pudo guardar el libro", 
            detalles: error.message 
        });
}

}
exports.put = async (req, res) => {
try {
    const idToModify = req.params._id;
    var newLibro = req.body;
     const modifiedLibro = await Libro.findByIdAndUpdate(idToModify, newLibro,  { new: true, runValidators: true });
     
    if(!modifiedLibro){res.status(404).json({error : "Libro no encontrado"})}
     res.status(200).json(modifiedLibro);
     
} catch (error) {
    console.log(error);
}

}

exports.delete = async (req, res) =>
{
    try{
        const deleteId = req.params._id;
        const deletedLibro = await Libro.findByIdAndDelete(deleteId);
        res.json(deletedLibro)
    }
    catch(error){
        console.log(error)
    }
}